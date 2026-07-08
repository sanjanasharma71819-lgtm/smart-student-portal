import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, LogOut, User, LayoutDashboard, Users, Menu } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark glass-panel sticky-top m-3 shadow-sm" style={{ border: '1px solid var(--glass-border)' }}>
      <div className="container-fluid px-4">
        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <span className="fs-4 fw-bold text-gradient">Smart Portal</span>
        </Link>

        {/* Responsive Toggle */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <Menu size={24} style={{ color: 'var(--text-primary)' }} />
        </button>

        {/* Collapsible Navbar Items */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 align-items-center">
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link px-3 ${isActive ? 'text-primary fw-semibold' : ''}`} style={{ color: 'var(--text-primary)' }} to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link px-3 ${isActive ? 'text-primary fw-semibold' : ''}`} style={{ color: 'var(--text-primary)' }} to="/about">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link px-3 ${isActive ? 'text-primary fw-semibold' : ''}`} style={{ color: 'var(--text-primary)' }} to="/contact">
                Contact
              </NavLink>
            </li>

            {/* Authenticated Links */}
            {user && (
              <>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link px-3 d-flex align-items-center gap-1 ${isActive ? 'text-primary fw-semibold' : ''}`} style={{ color: 'var(--text-primary)' }} to="/dashboard">
                    <LayoutDashboard size={16} /> Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link px-3 d-flex align-items-center gap-1 ${isActive ? 'text-primary fw-semibold' : ''}`} style={{ color: 'var(--text-primary)' }} to="/students">
                    <Users size={16} /> Students
                  </NavLink>
                </li>
              </>
            )}
          </ul>

          <div className="d-flex align-items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="btn btn-link nav-link p-2"
              aria-label="Toggle theme"
              style={{ color: 'var(--text-primary)', border: 'none', background: 'none' }}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {/* Auth Actions */}
            {user ? (
              <div className="dropdown">
                <button
                  className="btn btn-glass dropdown-toggle d-flex align-items-center gap-2"
                  type="button"
                  id="profileDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {user.profilePicture ? (
                    <img
                      src={user.profilePicture.startsWith('/uploads') ? `http://localhost:5000${user.profilePicture}` : user.profilePicture}
                      alt={user.name}
                      className="rounded-circle"
                      width="24"
                      height="24"
                      style={{ objectFit: 'cover' }}
                    />
                  ) : (
                    <User size={16} />
                  )}
                  <span>{user.name}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end glass-panel border-0 shadow-lg p-2" aria-labelledby="profileDropdown" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                  <li>
                    <Link className="dropdown-item d-flex align-items-center gap-2 rounded px-3 py-2 text-decoration-none" style={{ color: 'var(--text-primary)' }} to="/profile">
                      <User size={16} /> Profile
                    </Link>
                  </li>
                  <li>
                    <hr className="dropdown-divider" style={{ borderColor: 'var(--border-color)' }} />
                  </li>
                  <li>
                    <button
                      onClick={handleLogout}
                      className="dropdown-item text-danger d-flex align-items-center gap-2 rounded px-3 py-2 border-0 bg-transparent"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <Link to="/login" className="btn btn-glass">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary-gradient">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
