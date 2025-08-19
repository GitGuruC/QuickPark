import React, { useEffect } from 'react';
import { Redirect } from 'react-router-dom';

// Компонент для защиты маршрутов
const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));

  if (!user) {
    // Если нет пользователя, перенаправляем на страницу входа
    return <Redirect to="/login" />;
  }

  return children; // Если пользователь залогинен, отображаем защищенный компонент
};

export default ProtectedRoute;
