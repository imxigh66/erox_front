import React, { useState, useEffect } from 'react';
import { loginUser, getRoleByUser, registerUser } from '../../../Api/authApi';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom'; // For navigation
import './SignIn.css';
import { useTranslation } from 'react-i18next';

const SignIn = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showText, setShowText] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [phone, setPhone] = useState('');
  const [currentCity, setCurrentCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // Initialize useNavigate
  const { t } = useTranslation();

  const toggleForm = () => {
    setShowText(false);
    setTimeout(() => {
      setIsSignUp(!isSignUp);
      setShowText(true);
    }, 300);
  };

  useEffect(() => {
    setTimeout(() => {
      setShowText(true);
    }, 100);
  }, []);

  // Handle Login Function
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await loginUser({ username: email, password });
      const token = response.data.token;
      Cookies.set('AuthToken', token, { expires: 7 });

      const roleResponse = await getRoleByUser(email);
      const roles = roleResponse.data.roles;

      if (roles.includes('Admin')) {
        navigate('/admin');
      } else {
        navigate('/account');
      }
    } catch (err) {
      setError(t('errorLogin'));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle Registration Function
  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const userData = {
      username: email,
      password,
      firstName,
      lastName,
      dateOfBirth,
      phone,
      currentCity,
    };

    try {
      await registerUser(userData);
      setIsSignUp(false);
      setError(t('registrationSuccess'));
    } catch (err) {
      setError(t('errorRegistration'));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`login-container ${isSignUp ? 'sign-up-mode' : ''} ${showText ? 'show-text' : ''}`}>
      <div className="login-box">
        <div className="login-left">
          <h2 className="welcome-title">{t('welcomeTitle')}</h2>
          <p className="welcome-text">
            {t('welcomeText')}
          </p>
        </div>

        <div className="login-right">
          {!isSignUp ? (
            <div className="form-container">
              <h2 className="form-title">{t('loginTitle')}</h2>
              {error && <p className="error-message">{error}</p>}
              <form className="login-form" onSubmit={handleLogin}>
                <div className="input-group">
                  <i className="fas fa-envelope"></i>
                  <input
                    type="email"
                    placeholder={t('emailPlaceholder')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-lock"></i>
                  <input
                    type="password"
                    placeholder={t('passwordPlaceholder')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="login-btn" disabled={loading}>
                  {loading ? 'Logging in...' : t('loginButton')}
                </button>
                <p className="toggle-text">
                  {t('signupText')} <span onClick={toggleForm} className="toggle-link">{t('signupLink')}</span>
                </p>
              </form>
            </div>
          ) : (
            <div className="form-container">
              <h2 className="form-title">{t('signupTitle')}</h2>
              {error && <p className="error-message">{error}</p>}
              <form className="signup-form" onSubmit={handleSignUp}>
                <div className="input-group">
                  <i className="fas fa-user"></i>
                  <input
                    type="text"
                    placeholder={t('firstNamePlaceholder')}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-user"></i>
                  <input
                    type="text"
                    placeholder={t('lastNamePlaceholder')}
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-calendar"></i>
                  <input
                    type="date"
                    placeholder={t('dobPlaceholder')}
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-phone"></i>
                  <input
                    type="tel"
                    placeholder={t('phonePlaceholder')}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-map-marker-alt"></i>
                  <input
                    type="text"
                    placeholder={t('cityPlaceholder')}
                    value={currentCity}
                    onChange={(e) => setCurrentCity(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-envelope"></i>
                  <input
                    type="email"
                    placeholder={t('emailPlaceholder')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-lock"></i>
                  <input
                    type="password"
                    placeholder={t('passwordPlaceholder')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="login-btn" disabled={loading}>
                  {loading ? 'Signing up...' : t('signupButton')}
                </button>
                <p className="toggle-text">
                 {t('loginText')}<span onClick={toggleForm} className="toggle-link">{t('loginLink')}</span>
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignIn;
