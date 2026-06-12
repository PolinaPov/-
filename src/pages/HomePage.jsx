import React from 'react';
import Header from '../components/Header/Header';
import HeroBanner from '../components/HeroBanner/HeroBanner';
import ProductCard from '../components/ProductCard/ProductCard';
import Footer from '../components/Footer/Footer';
import { products } from '../data/products';

const HomePage = () => {
  return (
    <div className="home-page">
      <Header />
      <HeroBanner />
      <section className="hits">
        <h2>Хиты продаж</h2>
        <div className="hits__grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default HomePage;