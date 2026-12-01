import { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { gallery } from '../data/gallery';

export function Gallery(){
 const [filter,setFilter]=useState('TODOS');
 const [index,setIndex]=useState<number|null>(null);
 const [compare,setCompare]=useState(50);
 const dialog=useRef<HTMLDialogElement>(null);
 const categories=['TODOS',...Array.from(new Set(gallery.map(photo=>photo.category)))];
 const visible=filter==='TODOS'?gallery:gallery.filter(photo=>photo.category===filter);
 const item=index===null?null:visible[index];
 useEffect(()=>{if(index!==null&&!dialog.current?.open)dialog.current?.showModal();if(index===null&&dialog.current?.open)dialog.current.close();},[index]);
 function changeFilter(category:string){setIndex(null);setFilter(category);setCompare(50);}
 return <section className="projects section" id="projetos"><div className="wrap"><div className="section-head"><div><span className="kicker">JDS NA PRÁTICA / IMAGENS REAIS</span><h2>Gente de verdade.<br/><em>Cuidado de perto.</em></h2></div><p>Um pouco do trabalho da nossa equipe.<br/>Imagens do nosso dia a dia.</p></div>
 <div className="gallery-filters" role="group" aria-label="Filtrar fotos por serviço">{categories.map(category=><button type="button" key={category} aria-pressed={filter===category} onClick={()=>changeFilter(category)}>{category==='TODOS'?'Todas as fotos':category}</button>)}</div>
 <div className={`gallery-grid ${visible.length===1?'gallery-single':''}`} aria-live="polite">{visible.map((photo,position)=><button type="button" className="gallery-item" key={photo.image} onClick={()=>setIndex(position)}><img src={photo.image} alt={photo.alt} width="1400" height="1050" loading="lazy" decoding="async"/><span className="gallery-category">{photo.category}</span><span className="gallery-caption">{photo.caption}<b aria-hidden="true">↗</b></span></button>)}</div></div>
 <dialog ref={dialog} className="lightbox" aria-label="Galeria de imagens da JDS" onClose={()=>setIndex(null)} onClick={event=>{if(event.target===event.currentTarget)dialog.current?.close();}} onKeyDown={event=>{if(index===null||event.target instanceof HTMLInputElement)return;if(event.key==='ArrowRight')setIndex((index+1)%visible.length);if(event.key==='ArrowLeft')setIndex((index+visible.length-1)%visible.length);}}>{item&&<div className="lightbox-body"><button className="lightbox-close" type="button" aria-label="Fechar imagem" onClick={()=>dialog.current?.close()} autoFocus><X/></button>{item.before&&item.after?<div className="comparison"><div className="comparison-images"><img src={item.after} alt={`Depois: ${item.alt}`}/><img className="comparison-before" src={item.before} alt={`Antes: ${item.alt}`} style={{clipPath:`inset(0 ${100-compare}% 0 0)`}}/></div><label>Comparar antes e depois<input type="range" min="0" max="100" value={compare} onChange={event=>setCompare(Number(event.target.value))}/></label></div>:<img src={item.image} alt={item.alt}/>}<div className="lightbox-meta"><p>{item.caption}</p>{visible.length>1&&<div><button type="button" aria-label="Foto anterior" onClick={()=>setIndex((index!+visible.length-1)%visible.length)}><ChevronLeft/></button><button type="button" aria-label="Próxima foto" onClick={()=>setIndex((index!+1)%visible.length)}><ChevronRight/></button></div>}</div></div>}</dialog></section>;
}
