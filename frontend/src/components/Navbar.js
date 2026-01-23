/**
 * Navbar Component
 * Main navigation bar with language switcher and dark mode toggle
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiHome, FiBookmark, FiLogOut, FiSettings, FiMoon, FiSun } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import './Navbar.css';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { logout, user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  // Load dark mode preference on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.body.classList.add('dark-mode');
    }
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('preferredLanguage', lng);
  };

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    
    if (newMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">📰</span>
          <span className="brand-text">NewsVista</span>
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
              <button
                className="theme-toggle"
                onClick={toggleDarkMode}
                title={darkMode ? 'Light Mode' : 'Dark Mode'}
              >
                {darkMode ? <FiSun /> : <FiMoon />}
              </button>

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
            <button
              className="theme-toggle"
              onClick={toggleDarkMode}
              title={darkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {darkMode ? <FiSun /> : <FiMoon />}
            </button>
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
