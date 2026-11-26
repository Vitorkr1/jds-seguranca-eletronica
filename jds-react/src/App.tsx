import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import {
  Camera, Check, ChevronDown, ChevronLeft, ChevronRight,
  Fingerprint, House, MapPin, Menu, MessageCircle, Play,
  RadioTower, ScanLine, Settings2, ShieldCheck, SlidersHorizontal,
  Smartphone, Sparkles, Wrench, X, Zap,
} from 'lucide-react';
import { company, quoteUrl, whatsappUrl } from './config';

const navigation = [
  { id: 'solucoes', label: 'Soluções' },
  { id: 'diferenciais', label: 'Por que a JDS' },
  { id: 'projetos', label: 'Na prática' },
  { id: 'sobre', label: 'Sobre nós' },
  { id: 'contato', label: 'Contato' },
];

const services = [
  {
    title: 'Câmeras e CFTV', icon: Camera, category: 'Veja o que importa',
    text: 'Mais visibilidade sobre os ambientes, com um sistema pensado para o seu espaço.',
    detail: 'Planejamento de posicionamento, instalação e configuração de câmeras. Consulte as opções de imagem, gravação e acesso pelo celular disponíveis para o seu projeto.',
    subject: 'câmeras de segurança e CFTV',
  },
  {
    title: 'Alarmes e sensores', icon: RadioTower, category: 'Perceba os movimentos',
    text: 'Sensores de presença e abertura para complementar a proteção do imóvel.',
    detail: 'Uma solução definida a partir dos pontos de acesso e da rotina do local. A equipe orienta sobre central, sensores e recursos compatíveis com os equipamentos escolhidos.',
    subject: 'alarmes e sensores',
  },
  {
    title: 'Cerca elétrica e concertina', icon: Zap, category: 'Reforce o perímetro',
    text: 'Camadas de proteção para os limites de residências, empresas e condomínios.',
    detail: 'Avaliação do perímetro para indicar a instalação de cerca elétrica ou concertina, considerando as características do local. Converse com a equipe sobre a solução adequada.',
    subject: 'cerca elétrica e concertina',
  },
  {
    title: 'Controle de acesso', icon: Fingerprint, category: 'Organize as entradas',
    text: 'Mais controle sobre quem entra, com tecnologia adequada à sua operação.',
    detail: 'Opções com biometria, reconhecimento facial, tag, senha ou catracas, conforme o equipamento e o ambiente. A indicação é feita de acordo com o fluxo de pessoas e a necessidade do imóvel.',
    subject: 'controle de acesso',
  },
  {
    title: 'Portões e interfones', icon: House, category: 'Facilite sua rotina',
    text: 'Automação e comunicação para tornar o acesso ao imóvel mais prático.',
    detail: 'Instalação de automatizadores de portão e interfones, com ou sem vídeo. A compatibilidade e os recursos são avaliados antes de definir os equipamentos.',
    subject: 'portões automáticos e interfones',
  },
  {
    title: 'Manutenção de sistemas', icon: Wrench, category: 'Cuide do que já protege',
    text: 'Revisão e diagnóstico para equipamentos e instalações que precisam de atenção.',
    detail: 'Manutenção preventiva e corretiva, verificação de câmeras, sensores e cabeamento. Informe os equipamentos e o problema percebido para a equipe avaliar o atendimento.',
    subject: 'manutenção do meu sistema de segurança',
  },
];

const faqs = [
  {
    question: 'Como solicito um orçamento?',
    answer: 'Basta tocar em “Solicitar orçamento”. Você será direcionado ao WhatsApp oficial da JDS, com uma mensagem pronta para iniciar a conversa. Conte o que precisa, o tipo de imóvel e sua localização. Não é necessário criar uma conta ou preencher um cadastro neste site.',
  },
  {
    question: 'Quais regiões a JDS atende?',
    answer: 'A JDS atende Recife, Ipojuca e Região Metropolitana. Envie seu bairro ou município pelo WhatsApp para confirmar a disponibilidade de atendimento no seu endereço.',
  },
  {
    question: 'Posso acompanhar as câmeras pelo celular?',
    answer: 'Existem equipamentos que permitem acesso remoto por aplicativo. A disponibilidade depende do modelo, da configuração do sistema e da conexão de internet do imóvel. A equipe ajuda a escolher uma opção compatível com sua necessidade.',
  },
  {
    question: 'Vocês fazem manutenção de sistemas já instalados?',
    answer: 'Sim. A JDS realiza diagnóstico e manutenção preventiva e corretiva. Envie informações sobre o sistema e o problema percebido para que a equipe avalie os equipamentos e as condições do atendimento.',
  },
  {
    question: 'Qual solução é indicada para meu imóvel?',
    answer: 'A indicação depende dos acessos, das áreas que precisam de cobertura e da rotina do espaço. Câmeras, alarmes, proteção perimetral e controle de acesso podem ser combinados após a avaliação da necessidade.',
  },
  {
    question: 'Como são definidos o valor e o prazo da instalação?',
    answer: 'O orçamento e o prazo são informados pela equipe após entender o local, os equipamentos e o serviço necessário. Este site não gera valores automáticos nem confirma agendamentos.',
  },
];

type Media = { kind: 'image' | 'video'; src: string; caption: string };

const projects: Media[] = [
  { kind: 'image', src: '/images/equipe-instalacao.webp', caption: 'Atenção em cada etapa da instalação.' },
  { kind: 'image', src: '/images/instalacao-cftv.webp', caption: 'Instalação de câmeras pela equipe JDS.' },
  { kind: 'image', src: '/images/equipe-manutencao.webp', caption: 'Cuidado técnico com a infraestrutura.' },
];

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4.1Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="M8.4 7.6c.3-.2.6-.2.8.2l.9 1.9c.1.3 0 .5-.4 1-.2.2 0 .6.4 1a7.6 7.6 0 0 0 2.3 1.9c.4.2.6.2.8-.1l.8-1c.2-.2.4-.3.7-.1l1.8.9c.3.2.4.3.3.7-.2 1.1-1.3 1.8-2.3 1.7-2.5-.2-6.7-3.5-7-6.3-.1-.7.3-1.5.9-1.8Z" fill="currentColor"/></svg>;
}

function Instagram({ size = 24 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>;
}

function QuoteLink({ children = 'Solicitar orçamento', className = '', subject }: { children?: ReactNode; className?: string; subject?: string }) {
  return <a className={`button ${className}`} href={subject ? whatsappUrl(subject) : quoteUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{children}<span className="sr-only"> (abre no WhatsApp em nova aba)</span></a>;
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? ' eyebrow-light' : ''}`}><span aria-hidden="true" />{children}</p>;
}

function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    elements.forEach(element => {
      element.classList.add('reveal-ready');
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements.forEach(element => element.classList.remove('reveal-ready'));
    };
  }, []);
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
    };
    const closeOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const mediaQuery = window.matchMedia('(min-width: 1080px)');
    const closeOnDesktop = () => { if (mediaQuery.matches) setOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('pointerdown', closeOutside);
    mediaQuery.addEventListener('change', closeOnDesktop);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('pointerdown', closeOutside);
      mediaQuery.removeEventListener('change', closeOnDesktop);
    };
  }, [open]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -60% 0px' });
    navigation.forEach(item => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return <header className="site-header" ref={header}>
    <div className="container header-inner">
      <a href="#inicio" className="brand" aria-label="JDS Segurança Eletrônica — início" onClick={() => setOpen(false)}>
        <img src="/images/jds-logo.webp" alt="JDS Sistemas de Segurança" width="600" height="299" />
      </a>
      <nav id="main-navigation" aria-label="Navegação principal" className={`main-nav${open ? ' is-open' : ''}`}>
        {navigation.map(item => <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined} onClick={() => setOpen(false)}>{item.label}</a>)}
        <QuoteLink className="button-red mobile-quote" />
      </nav>
      <QuoteLink className="button-red header-quote"><span className="header-quote-full">Solicitar orçamento</span><span className="header-quote-short">Orçamento</span></QuoteLink>
      <button className="menu-toggle icon-button" type="button" ref={menuButton} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>;
}

function Hero() {
  const tiltVisual = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - .5;
    const vertical = (event.clientY - bounds.top) / bounds.height - .5;
    event.currentTarget.style.setProperty('--tilt-horizontal', `${horizontal * 7}deg`);
    event.currentTarget.style.setProperty('--tilt-vertical', `${vertical * -5}deg`);
  };
  const resetVisual = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--tilt-horizontal', '0deg');
    event.currentTarget.style.setProperty('--tilt-vertical', '0deg');
  };
  return <section id="inicio" className="hero" aria-labelledby="hero-title">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-orbit" aria-hidden="true" />
    <div className="container hero-inner">
      <div className="hero-copy">
        <div className="hero-label"><ShieldCheck size={16} /> Segurança eletrônica em Pernambuco</div>
        <h1 id="hero-title">A vida acontece.<br />A gente ajuda<br />a <span>proteger.</span></h1>
        <p>Cuidado com o que é seu. Tecnologia para o que vem pela frente. Soluções em segurança para sua casa, seu negócio e sua tranquilidade.</p>
        <div className="hero-actions"><QuoteLink className="button-red" /><a href="#solucoes" className="button button-glass">Explorar soluções</a></div>
        <div className="hero-location"><MapPin size={16} /><span>Recife, Ipojuca e Região Metropolitana</span></div>
      </div>
      <div className="hero-visual" onPointerMove={tiltVisual} onPointerLeave={resetVisual}>
        <div className="visual-topline"><span>PROTEÇÃO QUE SE CONECTA À SUA VIDA</span><ScanLine size={18} /></div>
        <div className="camera-frame">
          <img src="/images/camera.webp" alt="Câmera de segurança Intelbras, um dos equipamentos apresentados pela JDS" width="700" height="478" fetchPriority="high" />
          <div className="camera-shade" />
          <div className="visual-chip glass"><Camera size={20} /><span>Um novo olhar.<br /><strong>Mais possibilidades.</strong></span></div>
        </div>
        <div className="hero-glass-card glass"><div className="shield-medallion"><ShieldCheck size={26} /></div><div><span>TECNOLOGIA COM PROPÓSITO</span><p>O que importa merece cuidado.</p></div></div>
        <div className="visual-bottomline"><span>CÂMERAS · ACESSO · AUTOMAÇÃO</span><span>JDS / PE</span></div>
      </div>
    </div>
    <div className="hero-bottom container"><span>Seu espaço. Sua rotina. A solução certa.</span><a href="#solucoes">Conheça a JDS <ChevronDown size={16} /></a></div>
  </section>;
}

function TrustStrip() {
  return <div className="trust-strip"><div className="container trust-inner">
    <p>Segurança pensada<br /><strong>para a vida real.</strong></p>
    <div><House /><span>Casas e apartamentos</span></div>
    <div><Fingerprint /><span>Comércios e condomínios</span></div>
    <div><Settings2 /><span>Empresas e áreas externas</span></div>
  </div></div>;
}

function Services() {
  return <section id="solucoes" className="section services" aria-labelledby="services-title">
    <div className="container">
      <div className="section-heading" data-reveal><div><Eyebrow>Nossas soluções</Eyebrow><h2 id="services-title">Cada espaço tem um jeito.<br /><span>A proteção também.</span></h2></div><p>Da primeira câmera ao controle de acesso.<br />Encontre as possibilidades para o seu imóvel.</p></div>
      <div className="service-grid">
        {services.map(({ title, icon: Icon, category, text, detail, subject }) => <article className="service-card" key={title} data-reveal>
          <div className="service-icon"><Icon size={26} strokeWidth={1.5} /></div>
          <span className="service-category">{category}</span><h3>{title}</h3><p>{text}</p>
          <details className="service-details"><summary>Conhecer solução <ChevronDown size={17} /></summary><div><p>{detail}</p><a href={whatsappUrl(subject)} target="_blank" rel="noopener noreferrer">Conversar sobre esta solução<WhatsAppIcon /><span className="sr-only"> (nova aba)</span></a></div></details>
        </article>)}
      </div>
      <div className="services-footnote" data-reveal><SlidersHorizontal size={20} /><p>Não sabe por onde começar? A gente conversa e entende o que você precisa.</p><a href={quoteUrl} target="_blank" rel="noopener noreferrer">Fale com a JDS <span className="sr-only">(WhatsApp, nova aba)</span></a></div>
    </div>
  </section>;
}

function Benefits() {
  return <section id="diferenciais" className="section benefits" aria-labelledby="benefits-title"><div className="container benefits-layout">
    <div className="benefits-visual" data-reveal>
      <img src="/images/camera-instalacao.webp" alt="Detalhe de uma câmera sendo instalada" width="1067" height="600" loading="lazy" />
      <div className="benefits-photo-overlay" />
      <div className="benefits-image-copy"><ShieldCheck size={32} /><p>Não é só instalar.<br /><strong>É pensar em você.</strong></p></div>
      <div className="photo-label glass"><Check size={18} /> Do planejamento ao cuidado técnico</div>
    </div>
    <div className="benefits-copy" data-reveal><Eyebrow>Por que a JDS</Eyebrow><h2 id="benefits-title">Tecnologia é importante.<br /><span>Quem cuida, também.</span></h2><p className="section-intro">Um bom projeto começa entendendo o seu dia a dia. E continua em cada detalhe da instalação.</p>
      <div className="benefit-item"><div><SlidersHorizontal /></div><section><h3>Seu espaço como ponto de partida</h3><p>Equipamentos e posições definidos a partir das características e necessidades do imóvel.</p></section></div>
      <div className="benefit-item"><div><Smartphone /></div><section><h3>Tecnologia que faz sentido</h3><p>Orientação sobre os recursos disponíveis, a compatibilidade e o uso do sistema escolhido.</p></section></div>
      <div className="benefit-item"><div><Wrench /></div><section><h3>Cuidado além da instalação</h3><p>Diagnóstico e manutenção para dar atenção ao sistema que você já tem.</p></section></div>
    </div>
  </div></section>;
}

const towerFeatures = [
  { title: 'Câmeras em diferentes ângulos', label: 'Câmeras', text: 'A referência apresenta quatro câmeras laterais em dois níveis. Converse com a JDS sobre a configuração adequada ao seu espaço.', icon: Camera, left: '24%', top: '19%' },
  { title: 'Sinalizador azul no topo', label: 'Sinalização', text: 'O sinalizador azul fica na parte superior e compõe a identificação visual do modelo apresentado.', icon: Sparkles, left: '70%', top: '4%' },
  { title: 'Identidade JDS de ponta a ponta', label: 'Estrutura', text: 'Corpo cilíndrico, parte superior vermelha, faixa central clara e base azul. Uma apresentação baseada nas referências da empresa.', icon: ShieldCheck, left: '72%', top: '53%' },
];

const towerMedia: Media = {
  kind: 'image',
  src: '/images/totem-jds-referencia-v2.webp',
  caption: 'Totem JDS — visualização ilustrativa baseada nas referências fornecidas. Não é fotografia de uma instalação.',
};

function Tower({ onMedia }: { onMedia: (media: Media) => void }) {
  const [selected, setSelected] = useState(0);
  const FeatureIcon = towerFeatures[selected].icon;
  return <section id="totem" className="section tower" aria-labelledby="tower-title"><div className="container tower-layout">
    <div className="tower-copy" data-reveal><Eyebrow light>Totem de Segurança JDS</Eyebrow><h2 id="tower-title">Proteção com<br /><span>presença.</span></h2><p className="section-intro">Câmeras em diferentes direções. Sinalização no alto. A identidade JDS em cada detalhe.</p>
      <p className="tower-instruction">Explore os pontos do produto e conheça o modelo.</p>
      <div className="tower-selector" role="group" aria-label="Explore os recursos do totem">
        {towerFeatures.map((feature, index) => <button key={feature.title} type="button" aria-pressed={selected === index} aria-controls="tower-feature" onClick={() => setSelected(index)}><feature.icon size={18} /><span>{feature.label}</span></button>)}
      </div>
      <div id="tower-feature" className="tower-feature" aria-live="polite" aria-atomic="true"><FeatureIcon size={24} /><div><h3>{towerFeatures[selected].title}</h3><p>{towerFeatures[selected].text}</p></div></div>
      <QuoteLink className="button-glass" subject="o Totem de Segurança JDS">Solicitar orçamento do totem</QuoteLink>
      <p className="tower-availability">Configuração e instalação avaliadas pela equipe JDS.</p>
    </div>
    <div className="tower-showcase" data-reveal>
      <div className="tower-showcase-heading"><span>DESIGN JDS</span><span>VERMELHO · BRANCO · AZUL</span></div>
      <div className="tower-product-stage">
        <div className="tower-product-halo" aria-hidden="true" />
        <img className="tower-product-image" src={towerMedia.src} alt="Visualização ilustrativa do totem cilíndrico JDS em vermelho, branco e azul, com quatro câmeras laterais e sinalizador azul no topo" width="1024" height="1536" loading="lazy" />
        <div className="tower-hotspots" role="group" aria-label="Componentes do Totem JDS">
          {towerFeatures.map((feature, index) => <button className="tower-hotspot" key={feature.title} type="button" style={{ left: feature.left, top: feature.top }} data-component={feature.label} aria-label={feature.label} aria-pressed={selected === index} aria-controls="tower-feature" onClick={() => setSelected(index)}><feature.icon size={16} /><span className="tower-hotspot-label">{feature.label}</span></button>)}
        </div>
      </div>
      <button className="tower-enlarge" type="button" onClick={() => onMedia(towerMedia)}><ScanLine size={18} />Ampliar visualização</button>
      <p className="tower-illustration-note">Visualização ilustrativa baseada nas referências fornecidas.<br />Não é fotografia de uma instalação.</p>
    </div>
  </div></section>;
}

function Projects({ onMedia }: { onMedia: (media: Media) => void }) {
  return <section id="projetos" className="section projects" aria-labelledby="projects-title"><div className="container">
    <div className="section-heading" data-reveal><div><Eyebrow>JDS na prática</Eyebrow><h2 id="projects-title">Gente de verdade.<br /><span>Cuidado de perto.</span></h2></div><p>Um pouco do trabalho da nossa equipe.<br />Imagens reais, do nosso dia a dia.</p></div>
    <div className="project-grid">{projects.map((project, index) => <button className="project-card" key={project.src} type="button" onClick={() => onMedia(project)} data-reveal><img src={project.src} alt="" width={index === 1 ? '1280' : '1400'} height={index === 1 ? '718' : '1050'} loading="lazy" /><span className="project-overlay" /><span className="project-category">{['INSTALAÇÃO', 'CÂMERAS E CFTV', 'MANUTENÇÃO'][index]}</span><span className="project-caption">{project.caption}</span><span className="project-expand"><ScanLine size={20} /></span><span className="sr-only">Ampliar imagem</span></button>)}</div>
  </div></section>;
}

function Process() {
  const steps = [
    { icon: MessageCircle, title: 'A conversa começa', text: 'Conte pelo WhatsApp o que você precisa e onde fica o seu imóvel.' },
    { icon: ScanLine, title: 'O projeto toma forma', text: 'A equipe avalia a necessidade e orienta sobre as soluções e o orçamento.' },
    { icon: Settings2, title: 'Hora de instalar', text: 'Com o serviço alinhado, são combinadas a instalação e as orientações de uso.' },
    { icon: ShieldCheck, title: 'Cuidado que continua', text: 'Conte com a JDS para consultar serviços de revisão e manutenção.' },
  ];
  return <section className="section process" aria-labelledby="process-title"><div className="container"><div className="process-heading" data-reveal><Eyebrow>Simples desde o primeiro contato</Eyebrow><h2 id="process-title">Da sua ideia à instalação.<br /><span>Sem complicar.</span></h2></div><div className="process-grid">{steps.map(({ icon: Icon, title, text }) => <article key={title} data-reveal><div className="process-icon"><Icon size={25} strokeWidth={1.5} /></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}

function About({ onMedia }: { onMedia: (media: Media) => void }) {
  return <section id="sobre" className="section about" aria-labelledby="about-title"><div className="container about-layout"><div className="about-copy" data-reveal><Eyebrow>Somos a JDS</Eyebrow><h2 id="about-title">Perto de você.<br /><span>Do seu lado.</span></h2><p className="section-intro">Segurança eletrônica com atenção ao que realmente importa: as pessoas e os espaços que fazem parte da sua vida.</p><p>A JDS atua com instalação e manutenção de sistemas para residências, comércios, condomínios e empresas em Recife, Ipojuca e Região Metropolitana.</p><p>Câmeras, alarmes, proteção perimetral, acesso e automação. Diferentes tecnologias, com um mesmo ponto de partida: entender a sua necessidade.</p><a className="text-link" href={company.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={20} /> Acompanhe {company.instagramHandle}<span className="sr-only"> (Instagram, nova aba)</span></a></div><div className="about-visual" data-reveal><img src="/images/equipe-instalacao.webp" alt="Profissional da JDS trabalhando na instalação de um sistema de segurança" width="1400" height="1050" loading="lazy" /><button type="button" className="video-button glass" onClick={() => onMedia({ kind: 'video', src: '/video/jds-instalacao.mp4', caption: 'JDS em ação — vídeo original de instalação' })}><span><Play size={22} fill="currentColor" /></span><span>JDS em ação<strong>Veja nosso trabalho</strong></span></button><div className="about-image-tag"><Sparkles size={17} /> Tecnologia. Pessoas. Cuidado.</div></div></div></section>;
}

function ServiceArea() {
  return <section className="service-area" aria-labelledby="area-title"><div className="container area-layout" data-reveal><div className="area-icon"><MapPin size={35} strokeWidth={1.4} /></div><div><Eyebrow light>Conexão local</Eyebrow><h2 id="area-title">A proteção começa por perto.</h2><p>Atendimento em Recife, Ipojuca e Região Metropolitana.</p><div className="area-tags">{company.areas.map(area => <span key={area}>{area}</span>)}</div></div><a className="button button-glass" href={whatsappUrl('um serviço no meu endereço')} target="_blank" rel="noopener noreferrer">Consultar minha região<span className="sr-only"> (WhatsApp, nova aba)</span></a></div></section>;
}

function Faq() {
  return <section className="section faq" id="duvidas" aria-labelledby="faq-title"><div className="container faq-layout"><div data-reveal><Eyebrow>Antes de conversar</Eyebrow><h2 id="faq-title">Boas perguntas.<br /><span>Respostas claras.</span></h2><p>Ainda tem alguma dúvida?<br />A conversa pode começar por aqui.</p><QuoteLink className="button-outline">Tirar uma dúvida</QuoteLink></div><div className="faq-list" data-reveal>{faqs.map(faq => <details key={faq.question}><summary>{faq.question}<ChevronDown size={20} /></summary><p>{faq.answer}</p></details>)}</div></div></section>;
}

function Contact() {
  return <section id="contato" className="contact" aria-labelledby="contact-title"><div className="container"><div className="contact-panel" data-reveal><div className="contact-orbit" aria-hidden="true" /><div className="contact-copy"><Eyebrow light>Vamos cuidar do que é seu?</Eyebrow><h2 id="contact-title">Seu próximo passo<br />é uma <span>boa conversa.</span></h2><p>Conte o que precisa. A JDS ajuda você a encontrar<br className="desktop-break" /> o caminho para proteger seu espaço.</p><div className="contact-actions"><QuoteLink className="button-red">Conversar no WhatsApp</QuoteLink><a className="contact-phone" href="tel:+5581993862672">{company.phoneDisplay}</a></div><p className="contact-note">Contato direto com a JDS. Sem cadastro neste site.</p></div><div className="contact-symbol" aria-hidden="true"><ShieldCheck strokeWidth={0.8} /></div></div></div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="container"><div className="footer-main"><div className="footer-brand"><a href="#inicio" aria-label="JDS — voltar ao início"><img src="/images/jds-logo.webp" alt="JDS Sistemas de Segurança" width="600" height="299" loading="lazy" /></a><p>Tecnologia para proteger.<br />Pessoas para cuidar.</p></div><div><h2>Explore</h2><a href="#solucoes">Nossas soluções</a><a href="#projetos">JDS na prática</a><a href="#sobre">Sobre a JDS</a><a href="#duvidas">Perguntas frequentes</a></div><div><h2>Fale com a JDS</h2><a href={quoteUrl} target="_blank" rel="noopener noreferrer">{company.phoneDisplay}<span className="sr-only"> (WhatsApp, nova aba)</span></a><a href={company.instagram} target="_blank" rel="noopener noreferrer">{company.instagramHandle}<span className="sr-only"> (Instagram, nova aba)</span></a><a href={company.website} target="_blank" rel="noopener noreferrer">jdseguranca.online<span className="sr-only"> (nova aba)</span></a></div><div><h2>Onde atendemos</h2><p>Recife · Ipojuca<br />Região Metropolitana<br />Pernambuco</p><a className="footer-region" href={whatsappUrl('atendimento na minha região')} target="_blank" rel="noopener noreferrer"><MapPin size={16} /> Consulte seu endereço<span className="sr-only"> (WhatsApp, nova aba)</span></a></div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} JDS Segurança Eletrônica. Todos os direitos reservados.</p><a href="#inicio">De volta ao início</a></div></div></footer>;
}

function MediaDialog({ media, onClose, onNavigate }: { media: Media | null; onClose: () => void; onNavigate: (direction: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const hasGalleryNavigation = media?.kind === 'image' && projects.some(project => project.src === media.src);
  useEffect(() => {
    if (media && !dialog.current?.open) dialog.current?.showModal();
    if (!media && dialog.current?.open) dialog.current.close();
    if (!media) video.current?.pause();
  }, [media]);
  useEffect(() => {
    if (!media) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [media]);
  return <dialog className="media-dialog" ref={dialog} aria-label="Visualizador de mídia JDS" aria-describedby={media ? 'media-caption' : undefined} onClose={onClose} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} onKeyDown={event => {
    if (!hasGalleryNavigation) return;
    if (event.key === 'ArrowLeft') onNavigate(-1);
    if (event.key === 'ArrowRight') onNavigate(1);
  }}><div className="media-dialog-inner"><button type="button" className="icon-button dialog-close" aria-label="Fechar visualização" onClick={() => dialog.current?.close()} autoFocus><X /></button>{media && <>{media.kind === 'video' ? <video ref={video} src={media.src} controls playsInline preload="none" poster="/images/video-poster.webp" aria-label={media.caption} /> : <img src={media.src} alt={media.caption} />}<div className="media-caption-row"><p id="media-caption" aria-live="polite">{media.caption}</p>{hasGalleryNavigation && <div className="gallery-controls"><button type="button" className="icon-button" aria-label="Foto anterior" onClick={() => onNavigate(-1)}><ChevronLeft /></button><button type="button" className="icon-button" aria-label="Próxima foto" onClick={() => onNavigate(1)}><ChevronRight /></button></div>}</div></>}</div></dialog>;
}

export default function App() {
  const [media, setMedia] = useState<Media | null>(null);
  useReveal();
  const navigateGallery = (direction: number) => {
    if (!media || media.kind !== 'image') return;
    const index = projects.findIndex(project => project.src === media.src);
    if (index < 0) return;
    setMedia(projects[(index + direction + projects.length) % projects.length]);
  };
  return <><a className="skip-link" href="#conteudo">Pular para o conteúdo</a><Header /><main id="conteudo"><Hero /><TrustStrip /><Services /><Benefits /><Tower onMedia={setMedia} /><Projects onMedia={setMedia} /><Process /><About onMedia={setMedia} /><ServiceArea /><Faq /><Contact /></main><Footer /><a className="floating-whatsapp" href={quoteUrl} target="_blank" rel="noopener noreferrer" aria-label="Falar com a JDS no WhatsApp (nova aba)"><WhatsAppIcon /><span>Vamos conversar?</span></a><MediaDialog media={media} onClose={() => setMedia(null)} onNavigate={navigateGallery} /></>;
}
