import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__logo">
          <p>TechStore</p>
          <p>Интернет-магазин современной техники с доставкой по России</p>
        </div>
        <div className="footer__contacts">
          <h3>Контакты</h3>
          <p>+7 (800) 555-35-35</p>
          <p>support@techstore.ru</p>
          <p>Пн-Вс: 10:00 – 21:00</p>
          <p>г. Новосибирск, ул. Красный проспект, д. 15</p>
        </div>
      </div>
      <div className="footer__copyright">
        © 2026 TechStore. Все права защищены.
      </div>
    </footer>
  );
};

export default Footer;