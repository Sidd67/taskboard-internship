import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">
        <div className="navbar-logo">⚡</div>
        <span className="navbar-title">TaskBoard</span>
      </Link>

      <div className="navbar-nav">
        <Link
          to="/dashboard"
          className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
        >
          📊 Dashboard
        </Link>
        <Link
          to="/board"
          className={`nav-link ${location.pathname === '/board' ? 'active' : ''}`}
        >
          🗂️ Board
        </Link>
      </div>

      <div className="navbar-actions">
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          👋 {user?.name?.split(' ')[0]}
        </span>
        <div style={{ position: 'relative' }} ref={dropdownRef}>
          <div
            className="user-avatar"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            title="Account options"
          >
            {initials}
          </div>
          {dropdownOpen && (
            <div style={{
              position: 'absolute',
              top: '48px',
              right: 0,
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              minWidth: '200px',
              zIndex: 200,
              overflow: 'hidden',
              animation: 'slideUp 0.2s ease'
            }}>
              <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>
                <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user?.name}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  background: 'none',
                  border: 'none',
                  color: '#f87171',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '0.875rem',
                  fontFamily: 'Inter, sans-serif',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'var(--transition)'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >
                🚪 Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
