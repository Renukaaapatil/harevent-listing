import { Building2, MapPin, Award, Star } from 'lucide-react';

export default function StatsStrip({ totalAll, citiesCount, topVendorCount, avgRating }) {
  return (
    <div className="container stats-strip">
      <div className="stats-card" aria-label="Marketplace overview">
        <div className="stat-item">
          <span className="stat-icon">
            <Building2 size={20} />
          </span>
          <div>
            <div className="stat-value" id="total-vendor-count">{totalAll || '—'}</div>
            <div className="stat-label">Total Vendors Listed</div>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon gold">
            <Award size={20} />
          </span>
          <div>
            <div className="stat-value">{topVendorCount || '—'}</div>
            <div className="stat-label">Top Featured Brands</div>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon">
            <MapPin size={20} />
          </span>
          <div>
            <div className="stat-value">{citiesCount || '—'}</div>
            <div className="stat-label">Major Indian Cities</div>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon gold">
            <Star size={20} />
          </span>
          <div>
            <div className="stat-value">{avgRating ? `${avgRating}/5` : '—'}</div>
            <div className="stat-label">Average Vendor Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
}
