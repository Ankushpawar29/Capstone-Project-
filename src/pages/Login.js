import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API Call
    if(email) {
        login({ name: email.split('@')[0], email });
        navigate('/');
    }
  };

  return (
    <div className="login-form">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          placeholder="Enter email..." 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          required 
        />
        <input type="password" placeholder="Password (any)" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;