import { useState } from 'react';
import { partners } from '../data/partners';
import { config } from '../config';

export function PartnerBrands() {
  const [activeBrand, setActiveBrand] = useState<string | null>(null);

  if (!config.showPartners || partners.length === 0) return null;
  return (
    <section className="partner-brands" aria-labelledby="marcas-title">
      <div className="wrap partner-brands-inner">
        <h2 className="partner-brands-label" id="marcas-title">
          <span>Trabalhamos com</span><strong>marcas de confiança</strong>
        </h2>
        <div className="partner-brands-grid" aria-label="Marcas com que trabalhamos">
          {partners.map(partner => (
            <button
              key={partner.name}
              type="button"
              className={`partner-brand brand-${partner.name.toLowerCase()}`}
              aria-label={`Mostrar ${partner.name} em cores`}
              aria-pressed={activeBrand === partner.name}
              onClick={() => setActiveBrand(activeBrand === partner.name ? null : partner.name)}
            >
              <img src={partner.image} alt={partner.name} width={partner.width} height={partner.height} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
