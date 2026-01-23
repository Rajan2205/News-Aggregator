/**
 * Admin Dashboard Page
 * Display statistics and admin controls
 */

import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { adminService } from '../services/api';
import Spinner from '../components/Spinner';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  // Redirect non-admin users after hooks are registered
  if (user?.role !== 'admin') {
    return <Navigate to="/feed" replace />;
  }

  const fetchStats = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await adminService.getStats();
      setStats(response.data.data);
    } catch (err) {
      setError('Failed to load statistics');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-wrapper">
        <h1>{t('admin.adminDashboard')}</h1>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="flex-center" style={{ minHeight: '400px' }}>
            <Spinner />
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">👥</div>
                <div className="stat-content">
                  <div className="stat-label">{t('admin.totalUsers')}</div>
                  <div className="stat-value">{stats?.totalUsers || 0}</div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">📚</div>
                <div className="stat-content">
                  <div className="stat-label">{t('admin.totalSavedArticles')}</div>
                  <div className="stat-value">{stats?.totalSavedArticles || 0}</div>
                </div>
              </div>
            </div>

            {/* Language Preferences */}
            <div className="stats-section">
              <h2>{t('admin.languagePreferences')}</h2>
              {stats?.languageStats && stats.languageStats.length > 0 ? (
                <div className="chart">
                  {stats.languageStats.map((lang) => (
                    <div key={lang._id} className="chart-item">
                      <span className="chart-label">
                        {lang._id === 'en' ? 'English' : lang._id === 'hi' ? 'हिन्दी' : 'ગુજરાતી'}
                      </span>
                      <div className="chart-bar">
                        <div
                          className="chart-fill"
                          style={{
                            width: `${(lang.count / (stats.languageStats.reduce((a, b) => a + b.count, 0) || 1)) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <span className="chart-value">{lang.count}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p>{t('admin.noData')}</p>
              )}
            </div>

            {/* Popular Categories */}
            <div className="stats-section">
              <h2>{t('admin.popularCategories')}</h2>
              {stats?.categoryStats && stats.categoryStats.length > 0 ? (
                <div className="table">
                  <div className="table-header">
                    <div className="table-cell">Category</div>
                    <div className="table-cell">Users</div>
                  </div>
                  {stats.categoryStats.map((cat) => (
                    <div key={cat._id} className="table-row">
                      <div className="table-cell">{cat._id}</div>
                      <div className="table-cell">{cat.count}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>{t('admin.noData')}</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
