/**
 * News Feed Page
 * Main page displaying personalized news articles
 */

import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { FiSearch, FiRefreshCw } from 'react-icons/fi';
import { newsService } from '../services/api';
import NewsCard from '../components/NewsCard';
import Spinner from '../components/Spinner';
import './NewsFeed.css';

const NewsFeed = () => {
  const { t, i18n } = useTranslation();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [page, setPage] = useState(1);
  const [savedArticles, setSavedArticles] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [autoRefreshEnabled, setAutoRefreshEnabled] = useState(false);
  const [lastRefreshTime, setLastRefreshTime] = useState(null);
  const autoRefreshTimerRef = useRef(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [refreshPageCounter, setRefreshPageCounter] = useState(1);

  const CATEGORIES = [
    'all',
    'business',
    'entertainment',
    'general',
    'health',
    'science',
    'sports',
    'technology',
    'politics',
    'environment',
    'travel',
  ];

  const fetchNews = async () => {
    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      let response;
      const currentLanguage = i18n.language || 'en';
      
      if (searchQuery.trim()) {
        response = await newsService.searchNews(searchQuery, currentLanguage, page);
      } else if (selectedCategory !== 'all') {
        response = await newsService.getNewsByCategory(selectedCategory, currentLanguage, page);
      } else {
        // Default to general news
        response = await newsService.getNewsByCategory('general', currentLanguage, page);
      }

      const newsArticles = response.data?.data?.articles || [];
      setArticles(newsArticles);
      setLastRefreshTime(new Date());
      
      if (newsArticles.length === 0 && !searchQuery.trim()) {
        setError('No articles available at the moment. Please try again later.');
      }
    } catch (err) {
      console.error('Error fetching news:', err);
      setError(t('newsFeed.error') || 'Failed to load articles. Please try again.');
      setArticles([]); // Clear articles on error
    } finally {
      setLoading(false);
    }
  };

  // Main effect for category/page/language changes
  useEffect(() => {
    fetchNews();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, page, i18n.language]);

  // Auto-refresh effect (every 10 minutes when enabled)
  useEffect(() => {
    if (autoRefreshEnabled) {
      autoRefreshTimerRef.current = setInterval(() => {
        handleAutoRefresh();
      }, 10 * 60 * 1000); // 10 minutes

      return () => {
        if (autoRefreshTimerRef.current) {
          clearInterval(autoRefreshTimerRef.current);
        }
      };
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoRefreshEnabled, selectedCategory, searchQuery]);

  // Handle refresh button click
  const handleRefresh = async () => {
    setIsRefreshing(true);
    setError('');
    setSuccessMessage('');

    try {
      const currentLanguage = i18n.language || 'en';
      
      // Cycle through pages 1, 2, 3 to get different articles on each refresh
      const nextPage = (refreshPageCounter % 3) + 1;
      setRefreshPageCounter(nextPage);
      
      let response;
      if (searchQuery.trim()) {
        response = await newsService.searchNews(searchQuery, currentLanguage, nextPage);
      } else if (selectedCategory !== 'all') {
        response = await newsService.getNewsByCategory(selectedCategory, currentLanguage, nextPage);
      } else {
        // Default to general news
        response = await newsService.getNewsByCategory('general', currentLanguage, nextPage);
      }

      const newsArticles = response.data?.data?.articles || [];
      setArticles(newsArticles);
      setPage(nextPage);
      setLastRefreshTime(new Date());
      setSuccessMessage(t('newsFeed.refreshed') || `Refreshed with new articles from page ${nextPage}!`);
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      console.error('Error refreshing news:', err);
      setError(t('newsFeed.error') || 'Failed to refresh news. Please try again.');
    } finally {
      setIsRefreshing(false);
    }
  };

  // Handle auto-refresh
  const handleAutoRefresh = async () => {
    try {
      const currentLanguage = i18n.language || 'en';
      let response;
      if (searchQuery.trim()) {
        response = await newsService.searchNews(searchQuery, currentLanguage, 1);
      } else if (selectedCategory !== 'all') {
        response = await newsService.getNewsByCategory(selectedCategory, currentLanguage, 1);
      } else {
        // Default to general news
        response = await newsService.getNewsByCategory('general', currentLanguage, 1);
      }

      setArticles(response.data?.data?.articles || []);
      setLastRefreshTime(new Date());
    } catch (err) {
      console.error('Auto-refresh failed:', err);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    if (searchQuery.trim()) {
      fetchNews();
    }
  };

  const handleSaveArticle = async (article) => {
    try {
      await newsService.saveArticle({
        title: article.title,
        description: article.description,
        url: article.url,
        urlToImage: article.urlToImage,
        source: article.source?.name,
        author: article.author,
        publishedAt: article.publishedAt,
        content: article.content,
      });

      setSavedArticles((prev) => [...prev, article.url]);
      setSuccessMessage(t('newsFeed.saved'));
      setTimeout(() => setSuccessMessage(''), 2500);
    } catch (err) {
      setError('Failed to save article');
    }
  };

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const leadArticle = articles[0];
  const featureArticle = articles[1];
  const stackedArticles = articles.slice(2, 5);
  const gridArticles = articles.slice(5);

  return (
    <div className="feed-container">
      <div className="feed-wrapper">
        <header className="masthead">
          <div>
            <p className="masthead-eyebrow">{formattedDate}</p>
            <h1 className="masthead-title">{t('newsFeed.personalizedNews')}</h1>
          </div>
          <form onSubmit={handleSearch} className="masthead-search">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder={t('newsFeed.search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" aria-label="Search" className="search-submit">Search</button>
            <button
              type="button"
              className={`refresh-pill ${isRefreshing ? 'spinning' : ''}`}
              onClick={handleRefresh}
              disabled={isRefreshing}
              title="Refresh news"
            >
              <FiRefreshCw />
              <span>Refresh</span>
            </button>
          </form>
        </header>

        <div className="utility-strip">
          <div className="auto-refresh-toggle">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={autoRefreshEnabled}
                onChange={(e) => setAutoRefreshEnabled(e.target.checked)}
              />
              <span className="toggle-text">Auto-refresh every 10 min</span>
            </label>
            {lastRefreshTime && (
              <span className="last-refresh-time">
                Updated {lastRefreshTime.toLocaleTimeString()}
              </span>
            )}
          </div>

          <div className="category-filter">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(category);
                  setPage(1);
                }}
              >
                {t(`categories.${category}`, category)}
              </button>
            ))}
          </div>
        </div>

        {successMessage && <div className="alert alert-success">{successMessage}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="flex-center" style={{ minHeight: '400px' }}>
            <Spinner />
          </div>
        ) : articles.length === 0 ? (
          <div className="empty-state">
            <p>{t('newsFeed.noArticles')}</p>
          </div>
        ) : (
          <>
            <section className="feature-grid">
              {leadArticle && (
                <article className="lead-story" style={{ backgroundImage: `url(${leadArticle.urlToImage || ''})` }}>
                  <div className="lead-overlay">
                    <p className="chip">{leadArticle.source?.name || 'Top Story'}</p>
                    <h2>{leadArticle.title}</h2>
                    <p className="lead-subtext">{leadArticle.description}</p>
                    <div className="lead-meta">
                      <span>{leadArticle.author || 'Staff Writer'}</span>
                      <span>•</span>
                      <span>{new Date(leadArticle.publishedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </article>
              )}

              <div className="side-column">
                {featureArticle && (
                  <article className="feature-story">
                    {featureArticle.urlToImage && (
                      <img src={featureArticle.urlToImage} alt={featureArticle.title} />
                    )}
                    <div className="feature-copy">
                      <p className="chip muted">{featureArticle.source?.name || 'In Focus'}</p>
                      <h3>{featureArticle.title}</h3>
                      <p className="feature-subtext">{featureArticle.description}</p>
                    </div>
                  </article>
                )}

                <div className="stacked-list">
                  {stackedArticles.map((item, idx) => (
                    <article className="stacked-item" key={idx}>
                      <div>
                        <p className="chip muted">{item.source?.name || 'Update'}</p>
                        <h4>{item.title}</h4>
                        <p className="stacked-subtext">{item.description}</p>
                      </div>
                      {item.urlToImage && (
                        <img src={item.urlToImage} alt={item.title} />
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="latest-section">
              <div className="section-title">
                <h3>Latest News</h3>
                <div className="divider" />
              </div>
              <div className="news-grid">
                {(gridArticles.length ? gridArticles : articles.slice(0, 8)).map((article, index) => (
                  <NewsCard
                    key={`${article.url}-${index}`}
                    article={article}
                    onSave={handleSaveArticle}
                    isSaved={savedArticles.includes(article.url)}
                  />
                ))}
              </div>
            </section>

            <div className="pagination">
              <button
                className="btn btn-outline btn-sm"
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
              >
                {t('common.previous')}
              </button>
              <span className="page-info">Page {page}</span>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => setPage((prev) => prev + 1)}
              >
                {t('common.next')}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default NewsFeed;
