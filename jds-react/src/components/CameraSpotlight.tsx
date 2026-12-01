import { useRef } from 'react';
import type { PointerEvent } from 'react';
import { Quote } from './Link';
import { useReducedMotion } from '../hooks/useReducedMotion';

/** A real product photograph moves gently with the pointer; no fake camera feed. */
export function CameraSpotlight(){
  const image = useRef<HTMLImageElement>(null);
  const reduced = useReducedMotion();
  function move(event:PointerEvent<HTMLDivElement>){
    if(reduced || event.pointerType !== 'mouse' || !image.current) return;
    const rect=event.currentTarget.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width-.5;
    const y=(event.clientY-rect.top)/rect.height-.5;
    image.current.style.setProperty('--camera-x',`${(-y*5).toFixed(2)}deg`);
    image.current.style.setProperty('--camera-y',`${(x*7).toFixed(2)}deg`);
  }
  function reset(){image.current?.style.setProperty('--camera-x','0deg');image.current?.style.setProperty('--camera-y','0deg');}
  return <section className="camera-feature section" aria-labelledby="camera-feature-title"><div className="wrap camera-feature-grid">
    <div className="camera-feature-copy"><span className="kicker light">CÂMERAS E CFTV / JDS</span><h2 id="camera-feature-title">Um olhar atento.<br/><em>Mais perto de você.</em></h2><p>Da escolha dos pontos à instalação, a gente conversa sobre o que faz sentido para o seu espaço.</p><Quote subject="câmeras de segurança e CFTV" className="outline-light">Conversar sobre câmeras</Quote></div>
    <div className="camera-feature-stage" onPointerMove={move} onPointerLeave={reset}><div className="camera-feature-frame"><img ref={image} src="/images/camera.webp" width="700" height="478" alt="Fotografia de uma câmera de segurança instalada em uma parede" loading="lazy" decoding="async"/></div><div className="camera-feature-meta"><span>CÂMERAS / CFTV</span><span className="camera-pointer-hint">MOVA O MOUSE PARA EXPLORAR</span><span className="camera-touch-hint">TECNOLOGIA PARA CUIDAR</span></div></div>
  </div></section>;
}
