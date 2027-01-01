import { useState, useEffect, useCallback, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import StatsStrip from './components/StatsStrip';
import TopVendorsCarousel from './components/TopVendorsCarousel';
import VendorGrid from './components/VendorGrid';
import EventCategories from './components/EventCategories';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import VendorDetailModal from './components/VendorDetailModal';
import WhatsAppFloat from './components/WhatsAppFloat';

const INITIAL_FILTERS = {
  event: 'all',
  category: 'all',
  city: 'all',
};

export default function App() {
  // Search & filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sort, setSort] = useState('recommended');

  // Data from backend API
  const [vendors, setVendors] = useState([]);
  const [topVendors, setTopVendors] = useState([]);
  const [totalAll, setTotalAll] = useState(0);
  const [avgRating, setAvgRating] = useState(0);
  const [filterOptions, setFilterOptions] = useState({
    events: [],
    categories: [],
    cities: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  // Modals, auth session & toast
  const [loginModal, setLoginModal] = useState({ open: false, role: 'customer' });
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('harevent_demo_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  }, []);

  // Debounce header vendor search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 240);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Load initial metadata and featured top brands once
  useEffect(() => {
    let active = true;
    async function loadMetaAndTop() {
      try {
        const [metaRes, topRes] = await Promise.all([
          fetch('/api/meta'),
          fetch('/api/vendors?featured=true&sort=rating'),
        ]);
        if (!metaRes.ok || !topRes.ok) throw new Error('API error');
        const [metaData, topData] = await Promise.all([
          metaRes.json(),
          topRes.json(),
        ]);
        if (!active) return;
        setTotalAll(metaData.totalVendors);
        setAvgRating(metaData.avgRating);
        setFilterOptions(metaData.filters);
        setTopVendors(topData.vendors);
      } catch (err) {
        console.error('Meta fetch failed:', err);
      }
    }
    loadMetaAndTop();
    return () => {
      active = false;
    };
  }, [reloadTick]);

  // Fetch filtered vendors from Express backend whenever search, filters, or sort change
  useEffect(() => {
    const controller = new AbortController();

    async function fetchVendors() {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams();
        if (debouncedSearch.trim()) params.set('search', debouncedSearch.trim());
        if (filters.event !== 'all') params.set('event', filters.event);
        if (filters.category !== 'all') params.set('category', filters.category);
        if (filters.city !== 'all') params.set('city', filters.city);
        if (sort) params.set('sort', sort);

        const response = await fetch(`/api/vendors?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Server returned status ${response.status}`);
        }
        const data = await response.json();
        setVendors(data.vendors);
        setTotalAll(data.totalAll);
        if (data.filters) {
          setFilterOptions(data.filters);
        }
      } catch (err) {
        if (err.name === 'AbortError') return;
        console.error('Vendor fetch error:', err);
        setError('Please ensure the Express backend server is running on port 5000.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchVendors();
    return () => controller.abort();
  }, [debouncedSearch, filters, sort, reloadTick]);

  const scrollToVendors = () => {
    const el = document.getElementById('vendors');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetAll = () => {
    setSearchQuery('');
    setDebouncedSearch('');
    setFilters(INITIAL_FILTERS);
    setSort('recommended');
  };

  const handleQuickPick = (type, value) => {
    setFilters({ ...INITIAL_FILTERS, [type]: value });
    scrollToVendors();
  };

  const handleSelectEventOccasion = (eventId) => {
    setFilters((prev) => ({ ...prev, event: eventId }));
    if (eventId !== 'all') {
      scrollToVendors();
    }
  };

  const handleLoginSuccess = (loggedInUser, message) => {
    setUser(loggedInUser);
    try {
      localStorage.setItem('harevent_demo_user', JSON.stringify(loggedInUser));
    } catch {
      // Ignore storage errors
    }
    showToast(message || `Welcome, ${loggedInUser.name}!`);
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem('harevent_demo_user');
    } catch {
      // Ignore storage errors
    }
    showToast('You have been signed out.');
  };

  return (
    <>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenLogin={(role) => setLoginModal({ open: true, role })}
        user={user}
        onLogout={handleLogout}
        onBrandClick={handleResetAll}
      />

      <main>
        <HeroBanner
          filters={filters}
          filterOptions={filterOptions}
          totalAll={totalAll}
          onFilterChange={handleFilterChange}
          onApplySearch={scrollToVendors}
          onResetFilters={() => setFilters(INITIAL_FILTERS)}
          onQuickPick={handleQuickPick}
        />

        <StatsStrip
          totalAll={totalAll}
          citiesCount={filterOptions.cities.length}
          topVendorCount={topVendors.length}
          avgRating={avgRating}
        />

        <TopVendorsCarousel
          vendors={topVendors}
          onSelectVendor={setSelectedVendor}
        />

        <VendorGrid
          vendors={vendors}
          totalAll={totalAll}
          loading={loading}
          error={error}
          sort={sort}
          onSortChange={setSort}
          searchQuery={searchQuery}
          filters={filters}
          onRemoveSearch={() => {
            setSearchQuery('');
            setDebouncedSearch('');
          }}
          onRemoveFilter={(key) => handleFilterChange(key, 'all')}
          onResetAll={handleResetAll}
          onRetry={() => setReloadTick((prev) => prev + 1)}
          onSelectVendor={setSelectedVendor}
        />

        <EventCategories
          activeEvent={filters.event}
          onSelectEvent={handleSelectEventOccasion}
        />

        <AboutSection
          onOpenVendorLogin={() => setLoginModal({ open: true, role: 'vendor' })}
        />
      </main>

      <Footer
        onOpenLogin={(role) => setLoginModal({ open: true, role })}
        onQuickCity={(city) => handleQuickPick('city', city)}
      />

      <WhatsAppFloat />

      <LoginModal
        isOpen={loginModal.open}
        initialRole={loginModal.role}
        onClose={() => setLoginModal((prev) => ({ ...prev, open: false }))}
        onLoginSuccess={handleLoginSuccess}
      />

      <VendorDetailModal
        vendor={selectedVendor}
        onClose={() => setSelectedVendor(null)}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
