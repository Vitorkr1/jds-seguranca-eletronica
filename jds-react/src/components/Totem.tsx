import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Camera, ScanLine, ShieldCheck, Sparkles, X } from 'lucide-react';
import { Quote } from './Link';

const details = [
  { title: 'Câmeras em diferentes ângulos', label: 'Câmeras', text: 'A referência apresenta quatro câmeras laterais em dois níveis. Converse com a JDS sobre a configuração adequada ao seu espaço.', icon: Camera, left: '24%', top: '19%' },
  { title: 'Sinalizador azul no topo', label: 'Sinalização', text: 'O sinalizador azul fica na parte superior e compõe a identificação visual do modelo apresentado.', icon: Sparkles, left: '70%', top: '4%' },
  { title: 'Identidade JDS de ponta a ponta', label: 'Estrutura', text: 'Corpo cilíndrico, parte superior vermelha, faixa central clara e base azul. Uma apresentação baseada nas referências da empresa.', icon: ShieldCheck, left: '72%', top: '53%' },
];

export function Totem() {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const FeatureIcon = details[selected].icon;
  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next=(selected+(event.key==='ArrowRight'?1:details.length-1))%details.length;
    setSelected(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('button')[next]?.focus();
  }

  useEffect(() => {
    if (expanded && !dialog.current?.open) dialog.current?.showModal();
    if (!expanded && dialog.current?.open) dialog.current.close();
  }, [expanded]);

  return <section id="totem" className="totem section-dark"><div className="wrap totem-layout">
    <div className="totem-copy"><span className="kicker light">PRODUTO JDS / TOTEM DE SEGURANÇA</span><h2>Proteção<br/><em>com presença.</em></h2><p>Câmeras em diferentes direções. Sinalização no alto. A identidade JDS em cada detalhe.</p>
      <p className="totem-instruction">Explore os pontos do produto e conheça o modelo.</p>
      <div className="totem-tabs" role="group" aria-label="Características do totem" onKeyDown={navigate}>{details.map((item,index)=><button key={item.label} type="button" aria-pressed={selected===index} aria-controls="totem-detail" onClick={()=>setSelected(index)}>{item.label}</button>)}</div>
      <div id="totem-detail" className="totem-detail" aria-live="polite" aria-atomic="true"><FeatureIcon size={20}/><div key={selected} className="totem-detail-content"><strong>{details[selected].title}</strong><p>{details[selected].text}</p></div></div>
      <Quote subject="o Totem de Segurança JDS" className="outline-light">Solicitar orçamento do totem</Quote><small>Configuração e instalação avaliadas pela equipe JDS.</small>
    </div>
    <div className="totem-showcase">
      <div className="totem-showcase-heading"><span>DESIGN JDS</span><span>VERMELHO · BRANCO · AZUL</span></div>
      <div className="totem-product-stage"><div className="totem-product-halo" aria-hidden="true"/><img src="/images/totem-jds-referencia-v2.webp" alt="Visualização ilustrativa do totem cilíndrico JDS em vermelho, branco e azul, com quatro câmeras laterais e sinalizador azul no topo" width="1024" height="1536" loading="lazy"/><div className="totem-hotspots" role="group" aria-label="Pontos interativos do totem" onKeyDown={navigate}>{details.map((item,index)=><button key={item.label} className="totem-hotspot" type="button" style={{left:item.left,top:item.top}} aria-label={item.label} aria-pressed={selected===index} aria-controls="totem-detail" onClick={()=>setSelected(index)}><item.icon size={16}/><span className="totem-hotspot-label">{item.label}</span></button>)}</div></div>
      <button className="totem-enlarge" type="button" onClick={()=>setExpanded(true)}><ScanLine size={18}/> Ampliar visualização</button><p className="totem-illustration-note">Visualização ilustrativa baseada nas referências fornecidas.<br/>Não é fotografia de uma instalação.</p>
    </div>
  </div><dialog ref={dialog} className="lightbox" aria-label="Visualização ampliada do Totem JDS" onClose={()=>setExpanded(false)} onClick={event=>{if(event.target===event.currentTarget)dialog.current?.close();}}><div className="lightbox-body totem-dialog"><button className="lightbox-close" type="button" aria-label="Fechar visualização" onClick={()=>dialog.current?.close()} autoFocus><X/></button><img src="/images/totem-jds-referencia-v2.webp" alt="Visualização ilustrativa do Totem JDS com câmeras e sinalizador azul" width="1024" height="1536"/><p>Visualização ilustrativa. Configuração avaliada pela equipe JDS.</p></div></dialog></section>;
}
