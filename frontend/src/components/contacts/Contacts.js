// components/layout/PageLayout.js
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './ContactsCSS.css';

function Contacts() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <main className="contacts-page">
      <section className="contacts-hero" data-aos="fade-down">
        <h1>Свяжитесь с нами</h1>
        <p>Мы всегда на связи. Выберите удобный для вас способ связи — по телефону, почте или в мессенджерах.</p>
      </section>

      <section className="contact-info" data-aos="fade-up">
        <div className="info-box">
          <h3>Телефон</h3>
          <p><a href="tel:+79001234567">+7 (900) 123-45-67</a></p>
        </div>
        <div className="info-box">
          <h3>Email</h3>
          <p><a href="mailto:support@quickpark.ru">support@quickpark.ru</a></p>
        </div>
        <div className="info-box">
          <h3>Адрес</h3>
          <p>г. Ростов-на-Дону, ул. Гагарина, д. 1</p>
        </div>
      </section>

      <section className="messenger-section" data-aos="zoom-in">
        <h2>Мы в мессенджерах</h2>
        <div className="messenger-buttons">
          <a href="https://vk.com/quickpark" className="messenger-btn vk" target="_blank" rel="noopener noreferrer"><span>ВКонтакте</span></a>
          <a href="https://t.me/quickpark" className="messenger-btn telegram" target="_blank" rel="noopener noreferrer"><span>Telegram</span></a>
          <a href="https://wa.me/79001234567" className="messenger-btn whatsapp" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span></a>
        </div>
      </section>
    </main>
  );
}

export default Contacts;
