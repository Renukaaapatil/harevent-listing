import { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star, Crown, ArrowUpRight, MapPin } from 'lucide-react';
import { formatINR } from '../utils/format';

export default function TopVendorsCarousel({ vendors, onSelectVendor }) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [vendors, updateScrollButtons]);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  if (!vendors || vendors.length === 0) return null;

  return (
    <section className="section" id="top-vendors">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">
              <Crown size={14} />
              Curated Spotlight
            </span>
            <h2 className="section-title">Top Vendors & Brands</h2>
            <p className="section-subtitle">
              Handpicked, highest-rated event specialists loved by families and planners.
            </p>
          </div>

          <div className="carousel-controls">
            <button
              type="button"
              className="icon-btn"
              onClick={() => scrollTrack(-1)}
              disabled={!canPrev}
              aria-label="Scroll top vendors left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => scrollTrack(1)}
              disabled={!canNext}
              aria-label="Scroll top vendors right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          className="carousel-track"
          ref={trackRef}
          onScroll={updateScrollButtons}
          tabIndex={0}
          aria-label="Horizontally scrollable top vendors list"
        >
          {vendors.map((vendor) => (
            <article
              key={vendor.id}
              className="top-brand-card"
              onClick={() => onSelectVendor(vendor)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectVendor(vendor);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${vendor.name}`}
            >
              <div className="top-brand-media">
                <img src={vendor.image} alt={vendor.name} loading="lazy" />
                <span className="top-badge">
                  <Crown size={11} />
                  Top Brand
                </span>
                <span className="rating-pill">
                  <Star size={12} />
                  {vendor.rating.toFixed(1)}
                </span>
              </div>

              <div className="top-brand-body">
                <div className="top-brand-meta">
                  <span className="top-brand-cat">{vendor.category}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    <MapPin size={12} />
                    {vendor.city}
                  </span>
                </div>
                <h3 className="top-brand-name">{vendor.name}</h3>
                <p className="top-brand-tag">{vendor.shortTag}</p>
                <div className="top-brand-footer">
                  <span className="top-brand-price">
                    {formatINR(vendor.startingPrice)}{' '}
                    <span className="price-unit">{vendor.priceUnit}</span>
                  </span>
                  <span className="top-brand-cta">
                    Explore <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
