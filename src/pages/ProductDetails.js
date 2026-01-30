import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="detail-container">
      <img src={product.image} alt={product.title} />
      <div className="info">
        <h1>{product.title}</h1>
        <p className="category">{product.category}</p>
        <p className="desc">{product.description}</p>
        <h2>${product.price}</h2>
        <button onClick={() => addToCart(product)} className="btn-add">Add To Cart</button>
      </div>
    </div>
  );
};

export default ProductDetails;