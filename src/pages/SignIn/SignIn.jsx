import React, { useState, useEffect } from 'react';
import { loginUser, getRoleByUser, registerUser } from '../../../Api/authApi';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom'; // For navigation
import './SignIn.css';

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
      setError('Login failed. Please check your credentials.');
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
      // После успешной регистрации перенаправляем на страницу входа
      setIsSignUp(false);
      setError('Registration successful. Please log in.');
    } catch (err) {
      setError('Registration failed. Please check your details.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`login-container ${isSignUp ? 'sign-up-mode' : ''} ${showText ? 'show-text' : ''}`}>
      <div className="login-box">
        <div className="login-left">
          <h2 className="welcome-title">WELCOME BACK!</h2>
          <p className="welcome-text">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Deleniti?
          </p>
        </div>

        <div className="login-right">
          {!isSignUp ? (
            <div className="form-container">
              <h2 className="form-title">Login</h2>
              {error && <p className="error-message">{error}</p>}
              <form className="login-form" onSubmit={handleLogin}>
                <div className="input-group">
                  <i className="fas fa-envelope"></i>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-lock"></i>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="login-btn" disabled={loading}>
                  {loading ? 'Logging in...' : 'Login'}
                </button>
                <p className="toggle-text">
                  Don't have an account? <span onClick={toggleForm} className="toggle-link">Sign Up</span>
                </p>
              </form>
            </div>
          ) : (
            <div className="form-container">
              <h2 className="form-title">Sign Up</h2>
              {error && <p className="error-message">{error}</p>}
              <form className="signup-form" onSubmit={handleSignUp}>
                <div className="input-group">
                  <i className="fas fa-user"></i>
                  <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-user"></i>
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-calendar"></i>
                  <input
                    type="date"
                    placeholder="Date of Birth"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-phone"></i>
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-map-marker-alt"></i>
                  <input
                    type="text"
                    placeholder="Current City"
                    value={currentCity}
                    onChange={(e) => setCurrentCity(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-envelope"></i>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <i className="fas fa-lock"></i>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="login-btn" disabled={loading}>
                  {loading ? 'Signing up...' : 'Sign Up'}
                </button>
                <p className="toggle-text">
                  Already have an account? <span onClick={toggleForm} className="toggle-link">Login</span>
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
