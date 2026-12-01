import { partners } from '../data/partners';
import { config } from '../config';
import { External } from './Link';

export function PartnerBrands(){
 if(!config.showPartners || partners.length===0)return null;
 return <section className="partner-brands" aria-labelledby="marcas-title"><div className="wrap partner-brands-inner">
  <h2 className="partner-brands-label" id="marcas-title"><span>Trabalhamos com</span><strong>marcas de confiança</strong></h2>
  <div className="partner-brands-grid">{partners.map(partner=><External key={partner.name} href={partner.url} className={`partner-brand brand-${partner.name.toLowerCase()}`}><img src={partner.image} alt={`Logo ${partner.name}`} width={partner.width} height={partner.height} loading="lazy" decoding="async"/></External>)}</div>
 </div></section>;
}
