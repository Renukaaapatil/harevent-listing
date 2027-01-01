import { useEffect } from 'react';
import {
  X,
  Star,
  MapPin,
  BadgeCheck,
  Crown,
  Check,
  MessageCircle,
  CalendarHeart,
} from 'lucide-react';
import { formatINR, buildWhatsAppLink } from '../utils/format';

export default function VendorDetailModal({ vendor, onClose }) {
  useEffect(() => {
    if (!vendor) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [vendor, onClose]);

  if (!vendor) return null;

  const waLink = buildWhatsAppLink({
    phone: vendor.phone,
    message: `Hi ${vendor.name}, I saw your ${vendor.category} listing on HarEvent (${vendor.city}). Could you share availability and pricing details?`,
  });

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vendor-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog wide">
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close vendor details"
        >
          <X size={18} />
        </button>

        <div className="detail-hero">
          <img src={vendor.image} alt={vendor.name} />
          <div className="detail-hero-overlay">
            <div className="detail-hero-badges">
              <span className="cat-pill">{vendor.category}</span>
              {vendor.isTopVendor && (
                <span className="featured-mini-badge">
                  <Crown size={11} />
                  Top Brand
                </span>
              )}
              {vendor.verified && (
                <span
                  className="cat-pill"
                  style={{ backgroundColor: 'rgba(31, 122, 224, 0.88)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                >
                  <BadgeCheck size={12} /> Verified
                </span>
              )}
            </div>
            <h2 id="vendor-detail-title">{vendor.name}</h2>
          </div>
        </div>

        <div className="detail-body">
          <div className="detail-meta-bar">
            <span className="detail-meta-item">
              <MapPin size={16} color="#b83348" />
              {vendor.neighborhood}, {vendor.city}
            </span>
            <span className="detail-meta-item">
              <Star size={16} color="#c29342" fill="#c29342" />
              <strong>{vendor.rating.toFixed(1)}</strong> ({vendor.reviewCount} reviews)
            </span>
            <span className="detail-meta-item">
              <CalendarHeart size={16} color="#b83348" />
              {vendor.events.join(', ')}
            </span>
          </div>

          <p className="detail-description">{vendor.description}</p>

          <h4 className="detail-subheading">Included Services</h4>
          <div className="services-list">
            {vendor.services.map((service) => (
              <span key={service} className="service-chip">
                <Check size={14} />
                {service}
              </span>
            ))}
          </div>

          <div className="detail-footer">
            <div className="detail-price">
              <span>Starting package price</span>
              <strong>{formatINR(vendor.startingPrice)}</strong>{' '}
              <span style={{ display: 'inline', fontSize: '0.86rem' }}>{vendor.priceUnit}</span>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Close
              </button>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} />
                Inquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
