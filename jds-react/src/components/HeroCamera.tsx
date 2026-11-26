import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Camera, MousePointer2, Rotate3D } from 'lucide-react';
import type { CameraPose } from './camera-types';
import './hero-camera.css';

const CameraScene = lazy(() => import('./CameraScene'));

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false });
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch { return false; }
}

export default function HeroCamera() {
  const container = useRef<HTMLDivElement>(null);
  const target = useRef<CameraPose>({ horizontal: 0, vertical: 0, view: 0 });
  const invalidate = useRef<(() => void) | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState(0);
  const [fallback, setFallback] = useState('Visualização ilustrativa');
  const [failed, setFailed] = useState(false);
  const onReady = useCallback((requestFrame: () => void) => { invalidate.current = requestFrame; setReady(true); }, []);
  const onFailure = useCallback(() => { setFailed(true); setReady(false); setFallback('Visualização 2D disponível neste dispositivo'); }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px) and (any-pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      clearTimeout(timer);
      if (!desktop.matches || reduced.matches || connection?.saveData) {
        setEnabled(false); setReady(false);
        setFallback(reduced.matches ? 'Imagem estática · movimento reduzido' : 'Visualização ilustrativa · versão leve');
        return;
      }
      timer = setTimeout(() => {
        if (supportsWebGL()) setEnabled(true);
        else setFallback('Visualização 2D disponível neste dispositivo');
      }, 600);
    };
    update();
    desktop.addEventListener('change', update); reduced.addEventListener('change', update);
    return () => { clearTimeout(timer); desktop.removeEventListener('change', update); reduced.removeEventListener('change', update); };
  }, []);

  useEffect(() => {
    if (!container.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => setVisible(entries[0].isIntersecting), { rootMargin: '120px' });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!enabled || !visible || failed) { setReady(false); invalidate.current = null; return; }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      target.current.horizontal = event.clientX / window.innerWidth * 2 - 1;
      target.current.vertical = event.clientY / window.innerHeight * 2 - 1;
      invalidate.current?.();
    };
    const reset = () => { target.current.horizontal = 0; target.current.vertical = 0; invalidate.current?.(); };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', reset);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('blur', reset); };
  }, [enabled, visible, failed]);

  const changeView = (direction: number) => {
    setView(direction);
    target.current = { horizontal: 0, vertical: 0, view: direction };
    invalidate.current?.();
  };

  return <div className={`hero-visual camera-experience${ready ? ' is-3d-ready' : ''}`} ref={container}>
    <div className="camera-experience-heading"><span><Camera size={16} /> UM NOVO OLHAR</span><span>{ready ? '3D INTERATIVO' : 'DESIGN & TECNOLOGIA'}</span></div>
    <div className="camera-stage" role="img" aria-label={ready ? 'Câmera 3D ilustrativa que acompanha os movimentos do mouse. Também pode ser girada com os controles abaixo.' : 'Visualização ilustrativa de uma câmera de segurança.'}>
      <div className="camera-stage-rings" aria-hidden="true" />
      <img className="camera-poster" src="/images/camera-3d-poster.webp" alt="" width="1160" height="850" fetchPriority="high" />
      {enabled && visible && !failed && <SceneBoundary onFailure={onFailure}><Suspense fallback={null}><CameraScene target={target} onReady={onReady} onFailure={onFailure} /></Suspense></SceneBoundary>}
      <div className="camera-interaction-hint"><MousePointer2 size={17} /><span>{ready ? 'Mova o mouse. Mude o seu ponto de vista.' : fallback}</span></div>
    </div>
    <div className="camera-toolbar"><span><Rotate3D size={17} />{ready ? 'Explore cada ângulo' : 'Tecnologia para proteger'}</span>{ready ? <div role="group" aria-label="Girar a câmera 3D">{[{ value: -1, label: 'Esquerda' }, { value: 0, label: 'Frente' }, { value: 1, label: 'Direita' }].map(option => <button type="button" key={option.value} aria-pressed={view === option.value} onClick={() => changeView(option.value)}>{option.label}</button>)}</div> : <span className="camera-static-note">CÂMERA ILUSTRATIVA</span>}</div>
    <p className="camera-model-disclaimer">Representação ilustrativa. Equipamentos definidos conforme o projeto.</p>
  </div>;
}
