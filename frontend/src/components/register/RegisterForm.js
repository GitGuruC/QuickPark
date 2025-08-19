import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './RegisterCSS.css';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [errorMessage, setErrorMessage] = useState(''); // новое состояние
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMessage(''); // очищаем ошибку при вводе
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/register', formData);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/home');
    } catch (error) {
      console.error(error);
      if (error.response && error.response.status === 400) {
        setErrorMessage('Неверный пароль или данные регистрации');
      } else {
        setErrorMessage('Ошибка регистрации. Попробуйте снова.');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="register-form">
      <h2 className="register-title">Регистрация</h2>

      {errorMessage && <div className="error-text">{errorMessage}</div>}

      <input
        type="text"
        name="username"
        placeholder="Имя пользователя"
        value={formData.username}
        onChange={handleChange}
        required
        className="register-input"
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
        className="register-input"
      />
      <input
        type="password"
        name="password"
        placeholder="Пароль"
        value={formData.password}
        onChange={handleChange}
        required
        className="register-input"
      />
      <button type="submit" className="register-button">Зарегистрироваться</button>

      <p className="switch-auth">
        Уже есть аккаунт?{' '}
        <Link to="/login" className="switch-link-up">Войти</Link>
      </p>
    </form>
  );
};

export default RegisterForm;
