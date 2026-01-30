import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('all');
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="container">
      <div className="filters">
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter("men's clothing")}>Men</button>
        <button onClick={() => setFilter("women's clothing")}>Women</button>
        <button onClick={() => setFilter("electronics")}>Electronics</button>
      </div>
      
      <div className="product-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.title} />
            <h3>{product.title.substring(0, 20)}...</h3>
            <p>${product.price}</p>
            <div className="actions">
              <Link to={`/product/${product.id}`} className="btn-view">Details</Link>
              <button onClick={() => addToCart(product)} className="btn-add">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;