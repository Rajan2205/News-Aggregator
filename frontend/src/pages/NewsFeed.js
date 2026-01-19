/**
 * News Feed Page
 * Main page displaying personalized news articles
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiSearch } from 'react-icons/fi';
import { newsService } from '../services/api';
import NewsCard from '../components/NewsCard';
import Spinner from '../components/Spinner';
import './NewsFeed.css';

const NewsFeed = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [page, setPage] = useState(1);
  const [savedArticles, setSavedArticles] = useState([]);

  const CATEGORIES = ['all', 'business', 'entertainment', 'general', 'health', 'science', 'sports', 'technology'];

  useEffect(() => {
    fetchNews();
  }, [selectedCategory, page]);

  const fetchNews = async () => {
    setLoading(true);
    setError('');

    try {
      let response;
      if (searchQuery.trim()) {
        response = await newsService.searchNews(searchQuery, 'en', page);
      } else if (selectedCategory !== 'all') {
        response = await newsService.getNewsByCategory(selectedCategory, 'en', page);
      } else {
        response = await newsService.getPersonalizedNews(page);
      }

      setArticles(response.data.data.articles || []);
    } catch (err) {
      setError(t('newsFeed.error'));
    } finally {
      setLoading(false);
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
      // Show success message
      setTimeout(() => {
        alert(t('newsFeed.saved'));
      }, 500);
    } catch (err) {
      alert('Failed to save article');
    }
  };

  return (
    <div className="feed-container">
      <div className="feed-wrapper">
        {/* Header */}
        <div className="feed-header">
          <h1>{t('newsFeed.personalizedNews')}</h1>
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder={t('newsFeed.search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="btn btn-primary btn-sm">
              <FiSearch />
            </button>
          </form>
        </div>

        {/* Category Filter */}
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
              {t(`categories.${category === 'all' ? 'general' : category}`)}
            </button>
          ))}
        </div>

        {/* Error Message */}
        {error && <div className="alert alert-error">{error}</div>}

        {/* Loading */}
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
            {/* News Grid */}
            <div className="news-grid">
              {articles.map((article, index) => (
                <NewsCard
                  key={index}
                  article={article}
                  onSave={handleSaveArticle}
                  isSaved={savedArticles.includes(article.url)}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="pagination">
              <button
                className="btn btn-outline btn-sm"
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
              >
                {t('common.previous')}
              </button>
              <span className="page-info">
                {t('common.welcome')} {page}
              </span>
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
