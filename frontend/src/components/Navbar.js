/**
 * Navbar Component
 * Main navigation bar with language switcher
 */

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiHome, FiBookmark, FiLogOut, FiSettings } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import './Navbar.css';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { logout, user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    // Persist language preference to localStorage
    localStorage.setItem('preferredLanguage', lng);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">📰</span>
          <span className="brand-text">Global News</span>
        </Link>

        {isAuthenticated ? (
          <div className="navbar-menu">
            <div className="navbar-links">
              <Link to="/feed" className="nav-link">
                <FiHome /> {t('navbar.home')}
              </Link>
              <Link to="/saved" className="nav-link">
                <FiBookmark /> {t('navbar.saved')}
              </Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="nav-link">
                  <FiSettings /> {t('navbar.admin')}
                </Link>
              )}
            </div>

            <div className="navbar-right">
              <div className="language-selector">
                <button
                  className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
                  onClick={() => changeLanguage('en')}
                  title="English"
                >
                  EN
                </button>
                <button
                  className={`lang-btn ${i18n.language === 'hi' ? 'active' : ''}`}
                  onClick={() => changeLanguage('hi')}
                  title="हिन्दी"
                >
                  HI
                </button>
                <button
                  className={`lang-btn ${i18n.language === 'gu' ? 'active' : ''}`}
                  onClick={() => changeLanguage('gu')}
                  title="ગુજરાતી"
                >
                  GU
                </button>
              </div>

              <div className="user-info">
                <span className="username">{user?.name}</span>
              </div>

              <button onClick={handleLogout} className="btn btn-danger btn-sm">
                <FiLogOut /> {t('navbar.logout')}
              </button>
            </div>
          </div>
        ) : (
          <div className="navbar-auth">
            <Link to="/login" className="btn btn-outline btn-sm">
              {t('auth.login')}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
