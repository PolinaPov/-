import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleCartClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="product-card">
      <img 
        src={product.image} 
        alt={product.name} 
        className="product-card__image"
        onClick={handleCartClick}
        style={{ cursor: 'pointer' }}
      />
      <h3 
        className="product-card__title"
        onClick={handleCartClick}
        style={{ cursor: 'pointer' }}
      >
        {product.name}
      </h3>
      <div className="product-card__footer">
        <span className="product-card__price">
          {product.price.toLocaleString()} ₽
        </span>
        <button 
          className="product-card__btn"
          onClick={handleCartClick}
        >
          Корзина
        </button>
      </div>
    </div>
  );
};

export default ProductCard;