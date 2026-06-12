import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          <h1>TechStore</h1>
        </Link>
        
        <div className="header__search">
          <input type="text" placeholder="Поиск" className="search-input" />
        </div>
        
        <div className="header__actions">
          <button className="header__icon">👤</button>
          <button className="header__icon cart"></button>
          <button className="header__icon profile">👤</button>
        </div>

        {/* Ссылка "О нас" */}
        <Link to="/about" className="header__about-link">
          О TechStore
        </Link>
      </div>
    </header>
  );
};

export default Header;