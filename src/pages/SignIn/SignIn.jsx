import React, { useState, useEffect } from 'react';
import './SignIn.css';

const SignIn = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showText, setShowText] = useState(false);

  // Функция для переключения форм с анимацией
  const toggleForm = () => {
    setShowText(false); // Сначала убираем текст
    setTimeout(() => {
      setIsSignUp(!isSignUp); // Меняем форму через 300 мс
      setShowText(true); // Показываем текст заново с анимацией
    }, 300);
  };

  // Плавное появление текста при монтировании компонента
  useEffect(() => {
    setTimeout(() => {
      setShowText(true);
    }, 100); // Задержка перед появлением текста
  }, []);

  return (
    <div className={`login-container ${isSignUp ? 'sign-up-mode' : ''} ${showText ? 'show-text' : ''}`}>
      <div className="login-box">
        {/* Левая сторона - Панель приветствия */}
        <div className="login-left">
          <h2 className="welcome-title">WELCOME BACK!</h2>
          <p className="welcome-text">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Deleniti?
          </p>
        </div>

        {/* Правая сторона - Формы */}
        <div className="login-right">
          {!isSignUp ? (
            <div className="form-container">
              <h2 className="form-title">Login</h2>
              <form className="login-form">
                <div className="input-group">
                  <i className="fas fa-user"></i>
                  <input type="text" placeholder="Username" required />
                </div>
                <div className="input-group">
                  <i className="fas fa-lock"></i>
                  <input type="password" placeholder="Password" required />
                </div>
                <button type="submit" className="login-btn">Login</button>
                <p className="toggle-text">
                  Don't have an account? <span onClick={toggleForm} className="toggle-link">Sign Up</span>
                </p>
              </form>
            </div>
          ) : (
            <div className="form-container">
              <h2 className="form-title">Sign Up</h2>
              <form className="signup-form">
                <div className="input-group">
                  <i className="fas fa-user"></i>
                  <input type="text" placeholder="Username" required />
                </div>
                <div className="input-group">
                  <i className="fas fa-envelope"></i>
                  <input type="email" placeholder="Email" required />
                </div>
                <div className="input-group">
                  <i className="fas fa-lock"></i>
                  <input type="password" placeholder="Password" required />
                </div>
                <button type="submit" className="login-btn">Sign Up</button>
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
