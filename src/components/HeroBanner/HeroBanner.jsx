import React from 'react';

const HeroBanner = () => {
  return (
    <div className="hero-banner">
      <div className="hero-banner__content">
        <h2>Вернись к учёбе с новой техникой</h2>
        <p>Заказывай сейчас</p>
        <p>Рассрочка 0%</p>
        <p>Успей до 31 августа</p>
      </div>
      <div className="hero-banner__discount">
        <span className="discount-percent">-30%</span>
        <span className="discount-text">На всё!</span>
      </div>
    </div>
  );
};

export default HeroBanner;