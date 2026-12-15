import { useLanguage } from '../contexts/LanguageContext';

interface ServiceCard {
  index: string;
  category: string;
  title: string;
  price: string;
  desc: string;
  deliverables: string[];
  tools: string[];
}

interface ServiceTier {
  name: string;
  price: string;
  unit: string;
  summary: string;
  featured?: boolean;
}

export default function ServicesSection({
  onOpenQuote
}: {
  onOpenQuote?: (targetId?: string, offset?: number) => void;
}) {
  const { translations } = useLanguage();
  const services = (translations as any)?.services || {};
  const cards: ServiceCard[] = Array.isArray(services.cards) ? services.cards : [];
  const tiers: ServiceTier[] = Array.isArray(services.tiers) ? services.tiers : [];

  return (
    <section
      id="section-Services"
      className="services-editorial-section surface-grid-cream no-print"
    >
      <div className="container">
        <header className="services-header">
          <div>
            <span className="cream-eyebrow">
              {services.eyebrow || '05 / SERVICES & PACKAGES · TYM PRODUCTION'}
            </span>
            <h2 className="services-headline">
              {services.headline || 'Crafted to stop the scroll. Engineered to move revenue.'}
            </h2>
          </div>
          <p className="services-lead">{services.lead}</p>
        </header>

        <div className="services-grid">
          {cards.map((card) => (
            <article key={card.index} className="service-pillar-card">
              <div>
                <div className="service-card-top">
                  <span className="service-card-num">
                    <span>{card.index}</span>
                    <span>/</span>
                    <span>{card.category}</span>
                  </span>
                  <span className="service-price-chip tabular-nums">{card.price}</span>
                </div>

                <h3 className="service-card-title">{card.title}</h3>
                <p className="service-card-desc">{card.desc}</p>
              </div>

              <div>
                <ul className="service-deliverables">
                  {card.deliverables.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="service-tools-strip" aria-label="Tools used">
                {card.tools.map((tool, i) => (
                  <span key={i} className="service-tool-tag">
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* 3-Tier Transparent Pricing Strip Synced to $900 / $2,900 / $3,350 CAD */}
        {tiers.length > 0 && (
          <div className="services-tiers-panel">
            <div className="services-tiers-head">
              <h3>{services.tiersTitle}</h3>
              <span className="studio-editorial-kicker">
                {services.depositTerms || '30% DEPOSIT · 70% ON DELIVERY'}
              </span>
            </div>

            <div className="services-tiers-grid">
              {tiers.map((tier, idx) => (
                <div
                  key={idx}
                  className={`service-tier-box ${tier.featured ? 'featured' : ''}`}
                >
                  <span className="tier-name">{tier.name}</span>
                  <div className="tier-price-row">
                    <span className="tier-price-val tabular-nums">{tier.price}</span>
                    <span className="tier-price-unit">{tier.unit}</span>
                  </div>
                  <p className="tier-summary">{tier.summary}</p>
                </div>
              ))}
            </div>

            <div className="services-tiers-footer">
              <button
                type="button"
                className="studio-btn-primary"
                onClick={() => onOpenQuote?.('section-Pricing & Services', 16)}
              >
                {services.ctaCalculator || 'Open Interactive Estimator ↓'}
              </button>
              <a href="mailto:lebachanhtruc@gmail.com" className="studio-btn-ghost">
                {services.ctaDirect || 'Send Direct Email / SMS'}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
