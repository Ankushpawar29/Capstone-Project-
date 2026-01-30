import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { clearCart, total } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ address: '', card: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if(formData.address.length < 5) return alert("Address too short");
    
    alert("Order Placed Successfully!");
    clearCart();
    navigate('/');
  };

  return (
    <div className="container">
      <h2>Checkout - Total: ${total.toFixed(2)}</h2>
      <form onSubmit={handleSubmit} className="checkout-form">
        <label>Shipping Address</label>
        <textarea 
            required 
            onChange={e => setFormData({...formData, address: e.target.value})}
        ></textarea>
        
        <label>Credit Card Number</label>
        <input 
            type="text" 
            required 
            pattern="\d{16}" 
            title="16 digit card number"
            onChange={e => setFormData({...formData, card: e.target.value})}
        />
        
        <button type="submit" className="btn-checkout">Place Order</button>
      </form>
    </div>
  );
};

export default Checkout;