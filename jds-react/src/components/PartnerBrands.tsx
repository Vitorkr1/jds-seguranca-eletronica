import { partners } from '../data/partners';
import { config } from '../config';
import { External } from './Link';

export function PartnerBrands(){
 if(!config.showPartners || partners.length===0)return null;
 return <section className="partner-brands section" aria-labelledby="marcas-title"><div className="wrap">
  <div className="partner-brands-head"><div><span className="kicker light">TECNOLOGIA / MARCAS PARCEIRAS</span><h2 id="marcas-title">Boas escolhas.<br/><em>Para cada espaço.</em></h2></div><p>Marcas que fazem parte das soluções que a JDS apresenta para o seu projeto. Converse com nossa equipe sobre as opções disponíveis.</p></div>
  <div className="partner-brands-grid">{partners.map(partner=><External key={partner.name} href={partner.url} className="partner-brand"><span className="partner-brand-logo"><img src={partner.image} alt={`Logo ${partner.name}`} width={partner.width} height={partner.height} loading="lazy" decoding="async"/></span><span className="partner-brand-caption">{partner.name}<span aria-hidden="true">↗</span></span></External>)}</div>
 </div></section>;
}
