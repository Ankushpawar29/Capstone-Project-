import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, total } = useCart();
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Your Shopping Cart</h2>
      {cart.length === 0 ? <p>Cart is empty</p> : (
        <>
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} width="50" />
              <div>
                <h4>{item.title}</h4>
                <p>${item.price} x {item.qty}</p>
              </div>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
          <h3>Total: ${total.toFixed(2)}</h3>
          <button onClick={() => navigate('/checkout')} className="btn-checkout">Proceed to Checkout</button>
        </>
      )}
    </div>
  );
};

export default Cart;