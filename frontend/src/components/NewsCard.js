/**
 * News Card Component
 * Displays individual news article in card format
 */

import React, { useState } from 'react';
import { FiBookmark, FiShare2 } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './NewsCard.css';

const NewsCard = ({ article, onSave, isSaved = false }) => {
  const { t } = useTranslation();
  const [saved, setSaved] = useState(isSaved);

  const handleSave = (e) => {
    e.preventDefault();
    onSave(article);
    setSaved(true);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <article className="news-card">
      {article.urlToImage && (
        <div className="card-image">
          <img src={article.urlToImage} alt={article.title} />
          <button
            className={`save-btn ${saved ? 'saved' : ''}`}
            onClick={handleSave}
            title={t('newsFeed.save')}
          >
            <FiBookmark />
          </button>
        </div>
      )}

      <div className="card-content">
        <div className="card-meta">
          <span className="source">{article.source?.name || 'News'}</span>
          <span className="date">{formatDate(article.publishedAt)}</span>
        </div>

        <h3 className="card-title">{article.title}</h3>

        <p className="card-description">{article.description}</p>

        <div className="card-footer">
          <a href={article.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            {t('newsFeed.readMore')}
          </a>
          <button className="btn btn-outline btn-sm" title="Share">
            <FiShare2 />
          </button>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;
