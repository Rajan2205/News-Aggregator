/**
 * Signup Page
 * User registration page
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../services/api';
import './AuthPages.css';

const PASSWORD_REQUIREMENTS = {
  minLength: 8,
  maxLength: 20,
  hasUpperCase: /[A-Z]/,
  hasNumber: /[0-9]/,
  hasSpecialChar: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/,
};

const validatePassword = (password) => ({
  length: password.length >= PASSWORD_REQUIREMENTS.minLength && password.length <= PASSWORD_REQUIREMENTS.maxLength,
  hasUpperCase: PASSWORD_REQUIREMENTS.hasUpperCase.test(password),
  hasNumber: PASSWORD_REQUIREMENTS.hasNumber.test(password),
  hasSpecialChar: PASSWORD_REQUIREMENTS.hasSpecialChar.test(password),
});

const isPasswordStrong = (validation) => validation && Object.values(validation).every((v) => v);

const Signup = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [passwordValidation, setPasswordValidation] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (name === 'password') {
      setPasswordValidation(validatePassword(value));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError(t('auth.passwordsDoNotMatch'));
      return;
    }

    if (!isPasswordStrong(passwordValidation)) {
      setError(t('auth.passwordNotStrong'));
      return;
    }

    setLoading(true);

    try {
      const response = await authService.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      const { token, user } = response.data;
      login(user, token);
      navigate('/categories');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-form">
          <h1 className="auth-title">{t('auth.signup')}</h1>
          <p className="auth-subtitle">Create your account today</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">{t('auth.fullName')}</label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">{t('auth.email')}</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">{t('auth.password')}</label>
              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />
              {formData.password && (
                <div className="password-requirements">
                  <p className="requirements-title">{t('auth.passwordRequirements')}:</p>
                  <ul className="requirements-list">
                    <li className={passwordValidation?.length ? 'valid' : 'invalid'}>
                      {passwordValidation?.length ? '✓' : '✗'} {t('auth.requirement.length')}
                    </li>
                    <li className={passwordValidation?.hasUpperCase ? 'valid' : 'invalid'}>
                      {passwordValidation?.hasUpperCase ? '✓' : '✗'} {t('auth.requirement.uppercase')}
                    </li>
                    <li className={passwordValidation?.hasNumber ? 'valid' : 'invalid'}>
                      {passwordValidation?.hasNumber ? '✓' : '✗'} {t('auth.requirement.number')}
                    </li>
                    <li className={passwordValidation?.hasSpecialChar ? 'valid' : 'invalid'}>
                      {passwordValidation?.hasSpecialChar ? '✓' : '✗'} {t('auth.requirement.special')}
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">{t('auth.confirmPassword')}</label>
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ width: '100%' }}
            >
              {loading ? t('auth.signingUp') : t('auth.signup')}
            </button>
          </form>

          <p className="auth-footer">
            {t('auth.alreadyHaveAccount')}{' '}
            <Link to="/login" className="auth-link">
              {t('auth.loginNow')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
