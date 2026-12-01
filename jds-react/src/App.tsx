import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CameraSpotlight } from './components/CameraSpotlight';
import { Totem } from './components/Totem';
import { Gallery } from './components/Gallery';
import { Configurator } from './components/Configurator';
import { Marquee, Services, Benefits, Process, About, Area, Social, Faq, Contact, Footer } from './sections/Sections';
import { whatsappUrl } from './config';
import { useReducedMotion } from './hooks/useReducedMotion';

export default function App(){const reduced=useReducedMotion();const [preload,setPreload]=useState(false);
 useEffect(()=>{try{if(!sessionStorage.getItem('jds-visited')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){setPreload(true);sessionStorage.setItem('jds-visited','1');const timer=setTimeout(()=>setPreload(false),1100);return()=>clearTimeout(timer);}}catch{}},[]);
 useEffect(()=>{if(reduced||matchMedia('(max-width: 800px)').matches)return;let disposed=false;let stop=()=>{};import('lenis').then(({default:Lenis})=>{if(disposed)return;const lenis=new Lenis({duration:1.05,anchors:true});let frame=0;const tick=(time:number)=>{lenis.raf(time);frame=requestAnimationFrame(tick);};frame=requestAnimationFrame(tick);stop=()=>{cancelAnimationFrame(frame);lenis.destroy();};});return()=>{disposed=true;stop();};},[reduced]);
 useEffect(()=>{if(reduced||matchMedia('(max-width: 800px)').matches)return;let alive=true;let cleanup=()=>{};Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([module,plugin])=>{if(!alive)return;const gsap=module.gsap;gsap.registerPlugin(plugin.ScrollTrigger);const context=gsap.context(()=>{gsap.fromTo('.timeline',{ '--line':'0%' },{ '--line':'100%',ease:'none',scrollTrigger:{trigger:'.timeline',start:'top 85%',end:'bottom 40%',scrub:1}});gsap.fromTo('.about-image img',{scale:1.09,yPercent:-3},{scale:1.01,yPercent:3,ease:'none',scrollTrigger:{trigger:'.about',start:'top bottom',end:'bottom top',scrub:true}});});cleanup=()=>context.revert();});return()=>{alive=false;cleanup();};},[reduced]);
 return <><a href="#conteudo" className="skip-link">Pular para o conteúdo</a>{preload&&<div className="preloader" aria-hidden="true"><img src="/images/jds-logo.webp" alt=""/><span>● REC / INICIANDO</span></div>}<Header/><main id="conteudo"><Hero/><Marquee/><CameraSpotlight/><Services/><Configurator/><Totem/><Benefits/><Gallery/><Process/><About/><Area/><Social/><Faq/><Contact/></main><Footer/><a className="whatsapp-float" href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Conversar com a JDS pelo WhatsApp (abre em nova aba)"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4.1Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="M8.4 7.6c.3-.2.6-.2.8.2l.9 1.9c.1.3 0 .5-.4 1-.2.2 0 .6.4 1a7.6 7.6 0 0 0 2.3 1.9c.4.2.6.2.8-.1l.8-1c.2-.2.4-.3.7-.1l1.8.9c.3.2.4.3.3.7-.2 1.1-1.3 1.8-2.3 1.7-2.5-.2-6.7-3.5-7-6.3-.1-.7.3-1.5.9-1.8Z" fill="currentColor"/></svg><span>Fale com a JDS</span></a></>;
}
