/**
 * Saved Articles Page
 * Display user's saved/bookmarked articles
 */

import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FiTrash2 } from 'react-icons/fi';
import { newsService } from '../services/api';
import Spinner from '../components/Spinner';
import './SavedArticles.css';

const SavedArticles = () => {
  const { t } = useTranslation();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSavedArticles();
  }, []);

  const fetchSavedArticles = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await newsService.getSavedArticles(1, 50);
      setArticles(response.data.data.articles || []);
    } catch (err) {
      setError('Failed to load saved articles');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (articleId) => {
    try {
      await newsService.removeSavedArticle(articleId);
      setArticles((prev) => prev.filter((a) => a._id !== articleId));
    } catch (err) {
      alert('Failed to remove article');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="saved-container">
      <div className="saved-wrapper">
        <h1>{t('savedArticles.savedArticles')}</h1>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="flex-center" style={{ minHeight: '400px' }}>
            <Spinner />
          </div>
        ) : articles.length === 0 ? (
          <div className="empty-state">
            <p className="empty-title">📭 {t('savedArticles.noSavedArticles')}</p>
            <p>{t('savedArticles.startSaving')}</p>
          </div>
        ) : (
          <div className="saved-articles">
            {articles.map((article) => (
              <div key={article._id} className="saved-item">
                {article.urlToImage && (
                  <img src={article.urlToImage} alt={article.title} className="item-image" />
                )}
                <div className="item-content">
                  <h3 className="item-title">{article.title}</h3>
                  <p className="item-description">{article.description}</p>
                  <div className="item-meta">
                    <span className="item-source">{article.source}</span>
                    <span className="item-date">{formatDate(article.publishedAt)}</span>
                  </div>
                  <div className="item-actions">
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Read Full Article
                    </a>
                    <button
                      onClick={() => handleRemove(article._id)}
                      className="btn btn-danger btn-sm"
                    >
                      <FiTrash2 /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedArticles;
