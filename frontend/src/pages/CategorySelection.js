/**
 * Category Selection Page
 * Allow users to select their favorite news categories
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';
import { preferencesService } from '../services/api';
import './CategorySelection.css';

const CATEGORIES = [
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

const CategorySelection = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { updateUser } = useAuth();
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const handleContinue = async () => {
    if (selectedCategories.length === 0) {
      setError(t('categories.selectAtLeastOne'));
      return;
    }

    setLoading(true);
    setError('');

    try {
      await preferencesService.updatePreferences({
        selectedCategories,
      });

      // Update user in context
      updateUser({
        ...JSON.parse(localStorage.getItem('user')),
        selectedCategories,
      });

      navigate('/feed');
    } catch (err) {
      setError('Failed to save preferences');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="category-container">
      <div className="category-wrapper">
        <div className="category-header">
          <h1>{t('categories.selectCategories')}</h1>
          <p>Choose your interests to personalize your news feed</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="categories-grid">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategories.includes(category) ? 'selected' : ''}`}
              onClick={() => toggleCategory(category)}
            >
              <span className="category-icon">
                {category === 'business' && '💼'}
                {category === 'entertainment' && '🎬'}
                {category === 'general' && '📰'}
                {category === 'health' && '⚕️'}
                {category === 'science' && '🔬'}
                {category === 'sports' && '⚽'}
                {category === 'technology' && '💻'}
                {category === 'politics' && '🏛️'}
                {category === 'environment' && '🌿'}
                {category === 'travel' && '✈️'}
              </span>
              <span className="category-name">{t(`categories.${category}`)}</span>
            </button>
          ))}
        </div>

        <button
          className="btn btn-primary"
          onClick={handleContinue}
          disabled={loading}
          style={{ width: '100%', marginTop: 'var(--spacing-xl)' }}
        >
          {loading ? 'Processing...' : t('categories.continue')}
        </button>
      </div>
    </div>
  );
};

export default CategorySelection;
