import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../home/HomeStyle.css'; 
import './OwnersCSS.css';

function Owners() {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', phone: '' });
  
    useEffect(() => {
      AOS.init({ duration: 800, once: true });
    }, []);
  
    const handleInputChange = (e) => {
      setFormData({...formData, [e.target.name]: e.target.value});
    };
  
    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Отправленные данные:', formData);
      // тут можешь отправить данные на сервер
    };
  

  return (
    <main className="home">
      {/* Заголовок и вступление */}
 
    <section className="hero owner-hero">
  <div className="hero-text owners-text" data-aos="fade-right">
    <h1>Станьте партнёром <span className="hero-text-title">QuickPark</span></h1>
    <p>У вас есть парковочное пространство? Подключите его к нашей платформе и начните зарабатывать уже сегодня.</p>
    <button className="shine-button owners-button" onClick={() => setShowForm(true)}>
      Зарегистрировать парковку <span className="shine-effect"></span>
    </button>
    

  </div>
</section>
{showForm && (
  <div className="modal-overlay" onClick={() => setShowForm(false)}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()} data-aos="zoom-in">
      <h2 className="modal-title">Подключите вашу парковку</h2>
      <p className="modal-subtitle">Оставьте ваши контакты, и мы свяжемся с вами</p>
      <form className="register-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Как к вам обращаться?"
          value={formData.name}
          onChange={handleInputChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="+7 (___) ___-__-__"
          value={formData.phone}
          onChange={handleInputChange}
          pattern="^\+7\d{10}$"
          required
        />
        <button type="submit" className="modal-submit">Свяжитесь с нами!</button>
      </form>
      <p className="modal-privacy">
        Нажимая кнопку, вы соглашаетесь с <a href="/privacy" target="_blank">политикой конфиденциальности</a>.
      </p>
      <button className="modal-close" onClick={() => setShowForm(false)}>×</button>
    </div>
  </div>
)}
      {/* Преимущества для владельцев */}
      <section className="advantages">
        <h2 data-aos="fade-down">Почему c нами выгодно?</h2>
        <div className="advantages-grid">
          <div className="advantage-item" data-aos="fade-right">
            <span className="advantage-number">1</span>
            <div className="advantage-item-text">
              <div>Пассивный доход</div>
              <span className="advantage-item-two">Вы получаете прибыль от каждого бронирования — просто и прозрачно.</span>
            </div>
          </div>
          <div className="empty-cell"></div><div className="empty-cell"></div>
          <div className="advantage-item" data-aos="fade-left">
            <span className="advantage-number">2</span>
            <div className="advantage-item-text">
              <div>Бесплатное подключение</div>
              <span className="advantage-item-two">Мы не берём плату за размещение — только комиссия с бронирований.</span>
            </div>
          </div>
          <div className="advantage-item" data-aos="fade-right">
            <span className="advantage-number">3</span>
            <div className="advantage-item-text">
              <div>Контроль и аналитика</div>
              <span className="advantage-item-two">Вы видите все брони и доходы в личном кабинете в режиме реального времени.</span>
            </div>
          </div>
          <div className="empty-cell"></div><div className="empty-cell"></div>
          <div className="advantage-item" data-aos="fade-left">
            <span className="advantage-number">4</span>
            <div className="advantage-item-text">
              <div>Поддержка 24/7</div>
              <span className="advantage-item-two">Мы поможем вам на каждом этапе — от регистрации до первых клиентов.</span>
            </div>
          </div>
        </div>
      </section>

   

{/* Информационный блок с кнопкой вместо инструкции по шагам */}
<section className="info-section">
  <div className="info-container" data-aos="fade-up">
    <h2>Почему выбирают нас</h2>
    <p>
      Выбирая QuickPark, вы получаете не только стабильный доход, но и надёжного партнёра. Мы берём на себя все сложности:
      от технической поддержки до продвижения. С нами вы развиваете свой бизнес уверенно и без лишних забот.
    </p>
    <button className="shine-button owners-button" onClick={() => setShowForm(true)}>
      Присоединиться сейчас <span className="shine-effect"></span>
    </button>
  </div>
</section>

    </main>
  );
}

export default Owners;
