import { useState, useEffect } from 'react';
import { X, Eye, EyeOff, User, Store, Loader2 } from 'lucide-react';

export default function LoginModal({ isOpen, initialRole, onClose, onLoginSuccess }) {
  const [role, setRole] = useState(initialRole || 'customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setRole(initialRole || 'customer');
      setError('');
      setShowPassword(false);
    }
  }, [isOpen, initialRole]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, email, password, businessName }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Sign-in failed. Please try again.');
      }

      onLoginSuccess(data.user, data.message);
      setEmail('');
      setPassword('');
      setBusinessName('');
      onClose();
    } catch (err) {
      setError(err.message || 'Unable to reach login service.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close login modal"
        >
          <X size={18} />
        </button>

        <div className="login-modal-body">
          <div className="login-header">
            <h2 id="login-modal-title">
              {role === 'vendor' ? 'Vendor Partner Login' : 'Customer Login'}
            </h2>
            <p>
              {role === 'vendor'
                ? 'Manage your HarEvent storefront, packages, and client inquiries.'
                : 'Sign in to shortlist favorite vendors and track your event planning.'}
            </p>
          </div>

          <div className="role-tabs" role="tablist" aria-label="Account type">
            <button
              type="button"
              role="tab"
              aria-selected={role === 'customer'}
              className={`role-tab ${role === 'customer' ? 'active' : ''}`}
              onClick={() => {
                setRole('customer');
                setError('');
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <User size={14} /> Customer
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === 'vendor'}
              className={`role-tab ${role === 'vendor' ? 'active' : ''}`}
              onClick={() => {
                setRole('vendor');
                setError('');
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Store size={14} /> Vendor
              </span>
            </button>
          </div>

          {error && (
            <div className="form-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {role === 'vendor' && (
              <div className="form-group">
                <label htmlFor="login-business">Brand / Studio Name (optional)</label>
                <input
                  id="login-business"
                  type="text"
                  className="form-input"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Aarav Lens Studio"
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <input
                id="login-email"
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  role === 'vendor' ? 'studio@yourbrand.com' : 'you@example.com'
                }
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <div className="password-wrap">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter any 4+ characters (demo)"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', height: 46, marginTop: 6 }}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="spin" />
                  Signing in…
                </>
              ) : role === 'vendor' ? (
                'Continue as Vendor'
              ) : (
                'Continue as Customer'
              )}
            </button>
          </form>

          <div className="demo-note">
            <strong>Demo Mode:</strong> Full authentication is not required for this task.
            Enter any valid email and 4+ character password to test the <code>POST /api/login</code> flow.
          </div>
        </div>
      </div>
    </div>
  );
}
