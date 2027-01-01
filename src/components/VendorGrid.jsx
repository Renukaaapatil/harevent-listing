import { SearchX, WifiOff, X, RefreshCw, SlidersHorizontal } from 'lucide-react';
import VendorCard from './VendorCard';

export default function VendorGrid({
  vendors,
  totalAll,
  loading,
  error,
  sort,
  onSortChange,
  searchQuery,
  filters,
  onRemoveSearch,
  onRemoveFilter,
  onResetAll,
  onRetry,
  onSelectVendor,
}) {
  const activeChips = [];
  if (searchQuery.trim()) {
    activeChips.push({ key: 'search', label: `Search: "${searchQuery.trim()}"`, onRemove: onRemoveSearch });
  }
  if (filters.event !== 'all') {
    activeChips.push({ key: 'event', label: `Event: ${filters.event}`, onRemove: () => onRemoveFilter('event') });
  }
  if (filters.category !== 'all') {
    activeChips.push({ key: 'category', label: `Vendor: ${filters.category}`, onRemove: () => onRemoveFilter('category') });
  }
  if (filters.city !== 'all') {
    activeChips.push({ key: 'city', label: `City: ${filters.city}`, onRemove: () => onRemoveFilter('city') });
  }

  return (
    <section className="section section-alt" id="vendors">
      <div className="container">
        <div className="section-header" style={{ marginBottom: 18 }}>
          <div>
            <span className="section-eyebrow">
              <SlidersHorizontal size={14} />
              Live Vendor Directory
            </span>
            <h2 className="section-title">Explore Event Vendors</h2>
            <p className="section-subtitle">
              Real-time listings powered by the HarEvent Express & JSON API.
            </p>
          </div>
        </div>

        <div className="listing-toolbar">
          <div className="count-badge" aria-live="polite">
            {loading ? (
              <span>Updating vendor list…</span>
            ) : (
              <span>
                Showing <strong>{vendors.length}</strong> of <strong>{totalAll}</strong> vendors
              </span>
            )}
          </div>

          <div className="sort-control">
            <label htmlFor="vendor-sort">Sort by:</label>
            <select
              id="vendor-sort"
              value={sort}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Highest Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {activeChips.length > 0 && (
          <div className="active-filters" aria-label="Active filters">
            {activeChips.map((chip) => (
              <span key={chip.key} className="active-pill">
                {chip.label}
                <button
                  type="button"
                  onClick={chip.onRemove}
                  aria-label={`Remove ${chip.label}`}
                >
                  <X size={13} />
                </button>
              </span>
            ))}
            <button type="button" className="clear-all-link" onClick={onResetAll}>
              Clear all filters
            </button>
          </div>
        )}

        {error ? (
          <div className="state-panel">
            <div className="state-icon">
              <WifiOff size={24} />
            </div>
            <h3>Unable to load vendors</h3>
            <p>{error}</p>
            <button type="button" className="btn btn-primary" onClick={onRetry}>
              <RefreshCw size={15} />
              Try Again
            </button>
          </div>
        ) : loading ? (
          <div className="vendor-grid" aria-busy="true">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="skeleton-card">
                <div className="skeleton-box skeleton-img" />
                <div className="skeleton-body">
                  <div className="skeleton-box skeleton-line w-70" />
                  <div className="skeleton-box skeleton-line w-45" />
                  <div className="skeleton-box skeleton-line w-90" />
                </div>
              </div>
            ))}
          </div>
        ) : vendors.length === 0 ? (
          <div className="state-panel">
            <div className="state-icon">
              <SearchX size={24} />
            </div>
            <h3>No matching vendors found</h3>
            <p>
              Try clearing one of your filters or searching with a different vendor name,
              city, or category.
            </p>
            <button type="button" className="btn btn-primary" onClick={onResetAll}>
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="vendor-grid">
            {vendors.map((vendor) => (
              <VendorCard
                key={vendor.id}
                vendor={vendor}
                onSelectVendor={onSelectVendor}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
