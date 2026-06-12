import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header/Header.jsx';
import Footer from '../components/Footer/Footer.jsx';
import { products } from '../data/products.js';

const ProductPage = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div>
        <Header />
        <h1>Товар не найден</h1>
        <Footer />
      </div>
    );
  }

  return (
    <div className="product-page">
      <Header />
      <main className="product-page__content">
        <h1>{product.name}</h1>
        <div className="product-page__layout">
          <div className="product-page__image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="product-page__specs">
            {Object.entries(product.specs).map(([key, value]) => (
              <p key={key}>
                <strong>{key}:</strong> {value}
              </p>
            ))}
          </div>
          <div className="product-page__actions">
            <div className="product-page__price">
              {product.price.toLocaleString()} ₽
            </div>
            <button className="btn-primary">Добавить в корзину</button>
            <button className="btn-secondary">Купить</button>
          </div>
        </div>
        {product.delivery && (
          <div className="product-page__delivery">
            <h2>Самовывоз</h2>
            <p>{product.delivery.pickup}</p>
            <p>{product.delivery.pickupPoints}</p>
            <h2>Доставка</h2>
            <p>{product.delivery.delivery}</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProductPage;