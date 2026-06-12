import React from 'react';
import Header from '../components/Header/Header.jsx';
import Footer from '../components/Footer/Footer.jsx';

const AboutPage = () => {
  return (
    <div className="about-page">
      <Header />
      <main className="about-page__content">
        <h1 className="about-page__title">О TechStore</h1>
        
        <div className="about-page__cards">
          <div className="about-card about-card--truck">
            <p>TechStore — интернет-магазин современной техники с доставкой по всей России. Мы работаем не так давно и уже помогли более 10 000 клиентов обновить свои гаджеты.</p>
            <div className="about-card__icon about-card__icon--truck"></div>
          </div>
          <div className="about-card about-card--handshake">
            <p>Мы сотрудничаем только с официальными дистрибьюторами, поэтому гарантируем оригинальность каждого товара и заводскую гарантию от 12 месяцев.</p>
            <div className="about-card__icon about-card__icon--handshake"></div>
          </div>
        </div>

        <h2 className="about-page__subtitle">Контакты</h2>
        
        <div className="about-page__contacts">
          <div className="about-contacts__block">
            <h3>Свяжитесь с нами</h3>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <span>+7 (800) 555-35-35</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉</span>
              <span>support@techstore.ru</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">🕐</span>
              <span>Пн–Вс: 10:00 – 21:00</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <span>г. Новосибирск, ул. Красный проспект, д. 15</span>
            </div>
          </div>

          <div className="about-contacts__block">
            <h3>Мы в соцсетях</h3>
            <div className="social-item">
              <span className="social-icon social-icon--telegram">✈</span>
              <span>Telegram-канал с новостями и акциями</span>
            </div>
            <div className="social-item">
              <span className="social-icon social-icon--vk">VK</span>
              <span>VK: сообщество TechStore</span>
            </div>
            <div className="social-item">
              <span className="social-icon social-icon--youtube">▶</span>
              <span>Обзоры техники на YouTube</span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;