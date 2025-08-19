import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import '../statement/StatementCSS.css'

const Statement = () => {
  const [summary, setSummary] = useState({ total_reservations: 0, total_earnings: 0 });
  const [reservationsByDay, setReservationsByDay] = useState([]);
  const [reservationsByMonth, setReservationsByMonth] = useState([]);
  const parkingAreaId = 1; // Можно сделать динамическим

  useEffect(() => {
    // Получаем общую статистику
    axios.get(`http://localhost:3000/statistics/summary?parking_area_id=${parkingAreaId}`)
      .then(res => setSummary(res.data))
      .catch(console.error);

    // Получаем брони по дням недели
    axios.get(`http://localhost:3000/statistics/days?parking_area_id=${parkingAreaId}`)
      .then(res => setReservationsByDay(res.data))
      .catch(console.error);

    // Получаем брони по месяцам
    axios.get(`http://localhost:3000/statistics/months?parking_area_id=${parkingAreaId}`)
      .then(res => setReservationsByMonth(res.data))
      .catch(console.error);
  }, [parkingAreaId]);

  return (
    <div className="statementMainHome" style={{ padding: 20 }}>
      <h1 className="statementH1">Отчет</h1>

      <div style={{ marginBottom: 20 }}>
        <h2>Общая статистика</h2>
        <p><strong>Всего бронирований:</strong> {summary.total_reservations}</p>
        <p><strong>Общий доход:</strong> {summary.total_earnings} ₽</p>
      </div>

      <div style={{ marginBottom: 40 }}>
        <h2>Бронирования по дням недели(c 9 по 15 июня)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={reservationsByDay} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day_name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="reservations_count" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ marginBottom: 40 }}>
        <h2>Бронирования по месяцам (текущий год)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={reservationsByMonth} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month_name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="reservations_count" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Statement;
