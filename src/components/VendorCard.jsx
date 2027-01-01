import { Star, MapPin, BadgeCheck, Crown, MessageCircle } from 'lucide-react';
import { formatINR, buildWhatsAppLink } from '../utils/format';

export default function VendorCard({ vendor, onSelectVendor }) {
  const waLink = buildWhatsAppLink({
    phone: vendor.phone,
    message: `Hi ${vendor.name}, I found your profile on HarEvent and would love to know your availability and packages for my upcoming event.`,
  });

  return (
    <article className="vendor-card">
      <div
        className="vendor-media"
        onClick={() => onSelectVendor(vendor)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectVendor(vendor);
          }
        }}
        aria-label={`Open profile for ${vendor.name}`}
      >
        <img src={vendor.image} alt={`${vendor.name} — ${vendor.category}`} loading="lazy" />

        <div className="vendor-badges-left">
          <span className="cat-pill">{vendor.category}</span>
          {vendor.isTopVendor && (
            <span className="featured-mini-badge">
              <Crown size={10} />
              Top Brand
            </span>
          )}
        </div>

        <span className="rating-pill" title={`${vendor.reviewCount} reviews`}>
          <Star size={12} />
          {vendor.rating.toFixed(1)}
        </span>
      </div>

      <div className="vendor-body">
        <div className="vendor-title-row">
          <h3 className="vendor-name" onClick={() => onSelectVendor(vendor)}>
            {vendor.name}
          </h3>
          {vendor.verified && (
            <BadgeCheck
              size={18}
              className="verified-dot"
              title="Verified HarEvent vendor"
              aria-label="Verified"
            />
          )}
        </div>

        <div className="vendor-location">
          <MapPin size={13} />
          <span>
            {vendor.neighborhood}, {vendor.city}
          </span>
        </div>

        <p className="vendor-tagline">{vendor.shortTag}</p>

        <div className="event-tags">
          {vendor.events.slice(0, 3).map((ev) => (
            <span key={ev} className="event-tag">
              {ev}
            </span>
          ))}
        </div>

        <div className="vendor-price-row">
          <span className="price-label">Starting from</span>
          <span>
            <span className="price-value">{formatINR(vendor.startingPrice)}</span>{' '}
            <span className="price-unit">{vendor.priceUnit}</span>
          </span>
        </div>

        <div className="vendor-actions">
          <button
            type="button"
            className="btn btn-subtle btn-sm"
            onClick={() => onSelectVendor(vendor)}
          >
            View Details
          </button>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-icon-btn"
            title={`Chat with ${vendor.name} on WhatsApp`}
            aria-label={`Chat with ${vendor.name} on WhatsApp`}
          >
            <MessageCircle size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}
