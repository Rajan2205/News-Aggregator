/**
 * News Card Component
 * Displays individual news article in card format with share functionality
 */

import React, { useState } from 'react';
import { FiBookmark, FiShare2, FiTwitter, FiFacebook, FiLinkedin, FiLink } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './NewsCard.css';

const NewsCard = ({ article, onSave, isSaved = false }) => {
  const { t } = useTranslation();
  const [saved, setSaved] = useState(isSaved);
  const [showShareMenu, setShowShareMenu] = useState(false);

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

  const handleShare = (platform) => {
    const url = encodeURIComponent(article.url);
    const title = encodeURIComponent(article.title);
    
    let shareUrl = '';
    
    switch(platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${title}&url=${url}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${title}%20${url}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(article.url);
        alert('Link copied to clipboard!');
        setShowShareMenu(false);
        return;
      default:
        // Use Web Share API if available
        if (navigator.share) {
          navigator.share({
            title: article.title,
            text: article.description,
            url: article.url,
          }).catch(() => {});
        }
        setShowShareMenu(false);
        return;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
      setShowShareMenu(false);
    }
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
          
          <div className="share-container">
            <button 
              className="btn btn-outline btn-sm share-btn" 
              onClick={() => setShowShareMenu(!showShareMenu)}
              title="Share"
            >
              <FiShare2 />
            </button>
            
            {showShareMenu && (
              <div className="share-menu">
                <button onClick={() => handleShare('twitter')} className="share-option">
                  <FiTwitter /> Twitter
                </button>
                <button onClick={() => handleShare('facebook')} className="share-option">
                  <FiFacebook /> Facebook
                </button>
                <button onClick={() => handleShare('linkedin')} className="share-option">
                  <FiLinkedin /> LinkedIn
                </button>
                <button onClick={() => handleShare('whatsapp')} className="share-option">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg> WhatsApp
                </button>
                <button onClick={() => handleShare('copy')} className="share-option">
                  <FiLink /> Copy Link
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;
