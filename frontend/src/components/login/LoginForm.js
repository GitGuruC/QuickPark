import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom'; // добавил Link
import './LoginCSS.css';

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/login', formData);
  
      // Проверим, что пользователь точно есть в ответе
      if (response.data && response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
        navigate('/home');
      } else {
        setError('Неверный email или пароль');
      }
    } catch (error) {
      console.error(error);
  
      if (error.response && error.response.status === 401) {
        setError('Неверный email или пароль');
      } else if (error.response && error.response.status === 404) {
        setError('Пользователь не найден');
      } else {
        setError('Ошибка входа. Попробуйте позже.');
      }
  
      // Удаляем user из localStorage на случай, если он туда случайно попал
      localStorage.removeItem('user');
    }
  };
  
  

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <h2 className="login-title">Вход</h2>
      {error && <p className="error-text">{error}</p>}
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
        className="login-input"
      />
      <input
        type="password"
        name="password"
        placeholder="Пароль"
        value={formData.password}
        onChange={handleChange}
        required
        className="login-input"
      />
      <button type="submit" className="login-button">Войти</button>

      <p className="switch-auth">
        Нет аккаунта?{' '}
        <Link to="/" className="switch-link">Зарегистрироваться</Link>
      </p>
    </form>
  );
};

export default LoginForm;
