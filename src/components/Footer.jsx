import { Sparkles, MessageCircle, Mail, Phone } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/format';

export default function Footer({ onOpenLogin, onQuickCity }) {
  const cities = ['Mumbai', 'Delhi', 'Bengaluru', 'Jaipur', 'Hyderabad'];
  const waLink = buildWhatsAppLink({
    message: 'Hi HarEvent! I would like assistance planning an event.',
  });

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo">
              <span className="brand-mark" aria-hidden="true">
                <Sparkles size={19} />
              </span>
              <span className="brand-text">
                <span className="brand-name">HarEvent</span>
                <span className="brand-tagline">Event Marketplace</span>
              </span>
            </div>
            <p className="footer-desc">
              A curated discovery platform connecting event hosts with trusted photographers,
              decorators, caterers, stylists, musicians, and venues across India.
            </p>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <MessageCircle size={15} />
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h4 className="footer-heading">Explore</h4>
            <ul className="footer-links">
              <li><a href="#top-vendors">Top Brands</a></li>
              <li><a href="#vendors">All Vendors</a></li>
              <li><a href="#events">Browse by Event</a></li>
              <li><a href="#about">Why HarEvent</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Cities</h4>
            <ul className="footer-links">
              {cities.map((city) => (
                <li key={city}>
                  <button type="button" onClick={() => onQuickCity(city)}>
                    {city}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Get Started</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => onOpenLogin('customer')}>
                  Login as Customer
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenLogin('vendor')}>
                  Login as Vendor
                </button>
              </li>
              <li style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                <Mail size={14} /> hello@harevent.example
              </li>
              <li style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Phone size={14} /> +91 98765 43210
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2027 HarEvent LLP. Demo built for Full Stack Developer Intern Task.</span>
          <span>Sample vendor data stored in JSON & served via Express API.</span>
        </div>
      </div>
    </footer>
  );
}
