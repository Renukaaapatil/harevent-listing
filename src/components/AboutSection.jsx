import { ShieldCheck, MessageCircle, Sparkles, Store } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/format';

export default function AboutSection({ onOpenVendorLogin }) {
  const waLink = buildWhatsAppLink({
    message: 'Hi HarEvent team! I need help shortlisting vendors for my upcoming event.',
  });

  return (
    <section className="section section-alt" id="about">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Why HarEvent</span>
            <h2 className="section-title">Designed for Effortless Planning</h2>
            <p className="section-subtitle">
              Compare trusted vendors clearly, without endless calls or hidden fees.
            </p>
          </div>
        </div>

        <div className="pillars-grid">
          <div className="pillar-card">
            <span className="pillar-icon">
              <ShieldCheck size={22} />
            </span>
            <h3>Verified Portfolios</h3>
            <p>
              Every listed studio, caterer, florist, and venue is curated with transparent
              ratings, event specialties, and upfront starting prices.
            </p>
          </div>

          <div className="pillar-card">
            <span className="pillar-icon">
              <Sparkles size={22} />
            </span>
            <h3>Smart Live Search</h3>
            <p>
              Combine instant header vendor-name search with Event, Category, and City
              filters powered directly by our Express REST API.
            </p>
          </div>

          <div className="pillar-card">
            <span className="pillar-icon">
              <MessageCircle size={22} />
            </span>
            <h3>Direct WhatsApp Connect</h3>
            <p>
              Skip slow contact forms. Start a WhatsApp conversation with any vendor or
              HarEvent concierge in one click with a pre-filled inquiry.
            </p>
          </div>
        </div>

        <div className="vendor-cta-banner">
          <div>
            <h3>Are you an event vendor or creative brand?</h3>
            <p>
              Showcase your portfolio to couples, families, and corporate planners across
              India on HarEvent.
            </p>
          </div>
          <div className="vendor-cta-actions">
            <button
              type="button"
              className="btn btn-white"
              onClick={onOpenVendorLogin}
            >
              <Store size={16} />
              Login as Vendor
            </button>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={16} />
              Talk on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
