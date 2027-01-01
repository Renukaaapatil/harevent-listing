import { CalendarHeart, Briefcase, MapPin, Search, RotateCcw } from 'lucide-react';

const QUICK_PICKS = [
  { label: 'Weddings', type: 'event', value: 'Wedding' },
  { label: 'Photography', type: 'category', value: 'Photography' },
  { label: 'Mumbai', type: 'city', value: 'Mumbai' },
  { label: 'Jaipur', type: 'city', value: 'Jaipur' },
  { label: 'Catering', type: 'category', value: 'Catering' },
];

export default function HeroBanner({
  filters,
  filterOptions,
  totalAll,
  onFilterChange,
  onApplySearch,
  onResetFilters,
  onQuickPick,
}) {
  const hasFilters =
    filters.event !== 'all' || filters.category !== 'all' || filters.city !== 'all';

  const handleSubmit = (e) => {
    e.preventDefault();
    onApplySearch();
  };

  return (
    <section className="hero" id="top">
      <img
        src="/images/hero-banner.jpg"
        alt="Warmly illuminated luxury Indian wedding courtyard"
        className="hero-bg"
      />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-pill">
          <span className="hero-pill-dot" aria-hidden="true" />
          <span>
            {totalAll > 0
              ? `${totalAll} Curated Event Vendors Across ${filterOptions.cities.length || 5} Cities`
              : 'Curated Event Vendors Across India'}
          </span>
        </div>

        <h1 className="hero-title">
          Every unforgettable event begins with the <em>right team</em>.
        </h1>

        <p className="hero-subtitle">
          Explore verified photographers, floral designers, caterers, stylists, live bands,
          and heritage venues — connect directly on WhatsApp in seconds.
        </p>

        {/* Banner Search Filters: Event, Vendor, City */}
        <form className="filter-bar" onSubmit={handleSubmit} aria-label="Filter event vendors">
          <div className="filter-field">
            <label htmlFor="filter-event">
              <CalendarHeart size={13} />
              Event
            </label>
            <select
              id="filter-event"
              value={filters.event}
              onChange={(e) => onFilterChange('event', e.target.value)}
            >
              <option value="all">All Events</option>
              {filterOptions.events.map((ev) => (
                <option key={ev} value={ev}>
                  {ev}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-category">
              <Briefcase size={13} />
              Vendor
            </label>
            <select
              id="filter-category"
              value={filters.category}
              onChange={(e) => onFilterChange('category', e.target.value)}
            >
              <option value="all">All Categories</option>
              {filterOptions.categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-city">
              <MapPin size={13} />
              City
            </label>
            <select
              id="filter-city"
              value={filters.city}
              onChange={(e) => onFilterChange('city', e.target.value)}
            >
              <option value="all">All Cities</option>
              {filterOptions.cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-submit-wrap">
            <button type="submit" className="btn btn-primary filter-submit-btn">
              <Search size={16} />
              Explore
            </button>
            {hasFilters && (
              <button
                type="button"
                className="icon-btn"
                onClick={onResetFilters}
                title="Reset filters"
                aria-label="Reset filters"
              >
                <RotateCcw size={16} />
              </button>
            )}
          </div>
        </form>

        {/* Quick Filter Chips */}
        <div className="quick-chips">
          <span className="quick-chips-label">Popular:</span>
          {QUICK_PICKS.map((pick) => (
            <button
              key={pick.label}
              type="button"
              className="quick-chip"
              onClick={() => onQuickPick(pick.type, pick.value)}
            >
              {pick.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
