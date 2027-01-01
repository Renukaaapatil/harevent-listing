import { useState } from 'react';
import {
  Search,
  X,
  Menu,
  Sparkles,
  LogOut,
  User,
  Store,
} from 'lucide-react';

export default function Header({
  searchQuery,
  onSearchChange,
  onOpenLogin,
  user,
  onLogout,
  onBrandClick,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLoginClick = (role) => {
    setMobileOpen(false);
    onOpenLogin(role);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        {/* Brand Logo */}
        <a
          href="#top"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            onBrandClick();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            <Sparkles size={20} strokeWidth={2.2} />
          </span>
          <span className="brand-text">
            <span className="brand-name">HarEvent</span>
            <span className="brand-tagline">Event Marketplace</span>
          </span>
        </a>

        {/* Header Vendor Name Search */}
        <div className="header-search" role="search">
          <Search size={16} className="header-search-icon" aria-hidden="true" />
          <label htmlFor="header-vendor-search" className="sr-only">
            Search vendors by name
          </label>
          <input
            id="header-vendor-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search vendor name, city, or style..."
            autoComplete="off"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#top-vendors" className="nav-link">Top Brands</a>
          <a href="#vendors" className="nav-link">Vendors</a>
          <a href="#events" className="nav-link">Events</a>
          <a href="#about" className="nav-link">About</a>
        </nav>

        {/* Auth Actions */}
        <div className="header-actions">
          {user ? (
            <div className="session-chip">
              <div className="session-info">
                <span className="session-name">{user.name}</span>
                <span className="session-role">{user.role}</span>
              </div>
              <button
                type="button"
                className="icon-btn"
                style={{ width: 32, height: 32 }}
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => handleLoginClick('customer')}
              >
                <User size={14} />
                Login as Customer
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => handleLoginClick('vendor')}
              >
                <Store size={14} />
                Login as Vendor
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="icon-btn mobile-menu-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-links" aria-label="Mobile navigation">
          <a href="#top-vendors" onClick={() => setMobileOpen(false)}>Top Brands</a>
          <a href="#vendors" onClick={() => setMobileOpen(false)}>All Vendors</a>
          <a href="#events" onClick={() => setMobileOpen(false)}>Browse by Event</a>
          <a href="#about" onClick={() => setMobileOpen(false)}>Why HarEvent</a>
        </nav>
        {user ? (
          <div className="session-chip" style={{ justifyContent: 'space-between' }}>
            <div className="session-info">
              <span className="session-name">{user.name}</span>
              <span className="session-role">Signed in as {user.role}</span>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setMobileOpen(false);
                onLogout();
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="mobile-auth-stack">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => handleLoginClick('customer')}
            >
              Customer Login
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => handleLoginClick('vendor')}
            >
              Vendor Login
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
