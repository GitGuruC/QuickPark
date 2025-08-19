import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './HomeStyle.css'; // Подключаем стили
import axios from 'axios';

function Home() {
  const [parkingAreas, setParkingAreas] = useState([]);
  const navigate = useNavigate();
  const popularRef = useRef(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      setShowScrollTop(scrollY > 400); // показать, если прокрутка больше 400px
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
  axios.get('http://localhost:3000/parking/infoparking')
    .then((response) => {
      setParkingAreas(response.data);
    })
    .catch((error) => {
      console.error('Ошибка при получении парковок:', error);
    });
}, []);
  
  return (
    <main className="home">
      {/* 1. Главный экран */}
      <div className="section-img-1">
        <section className="hero">
          <div className="hero-text" data-aos="fade-right">
            <h1>Паркуйтесь проще с <a className='hero-text-title'>«QuickPark»</a></h1>
            <p>«QuickPark» — это цифровой сервис по аренде мест в паркингах и стоянках на территории России и СНГ.</p>
            <button onClick={() => popularRef.current.scrollIntoView({ behavior: 'smooth' })} className="shine-button">Найти парковку <span class="shine-effect"></span></button>
          </div>
        </section>
        <img src="main1.png" alt="Парковка" />
      </div>
      {/* 2. Популярные парковки */}
      <section className="popular-parkings" ref={popularRef}>
        <h2 data-aos="fade-down">Популярные парковки</h2>
        <div className="parking-cards">
          {/* Карточка парковки */}
{parkingAreas.map((area, index) => (
  <div className="parking-card" data-aos="zoom-in" key={area.id || index}>
    <img src={`parkHome${index+1}.webp`} alt={area.name} />
    <h3>{area.name}</h3>
    <p>{area.address}</p>
    {console.log(area.address,area.name)}
    
    <button
      onClick={() => navigate(`/park${area.id || index + 1}`)}
      className="shine-button"
    >
      Подробнее <span className="shine-effect"></span>
    </button>
  </div>
))}

          
        </div>
      </section>

      {/* 4. Наши преимущества */}
      <section className="advantages">
  <h2>Наши преимущества</h2>
  <div className="advantages-grid">
    <div className="advantage-item" data-aos="fade-right">
      <span className="advantage-number">1</span> 
      <div className="advantage-item-text">
        <div>Быстрая бронь </div>
        <span className="advantage-item-two">С нашим сервисом вы можете забронировать парковку всего за пару кликов — никаких звонков и очередей.</span>
      </div>
    </div>
    <div className="empty-cell"></div>
    <div className="empty-cell"></div>
    <div className="advantage-item" data-aos="fade-left">      
      <span className="advantage-number">2</span> 
      <div className="advantage-item-text">
        <div>Надёжная оплата </div>
        <span className="advantage-item-two">Платежи проходят через защищённую систему — никаких рисков, только прозрачные условия.</span>
      </div>
    </div>
    <div className="advantage-item" data-aos="fade-right">      
      <span className="advantage-number">3</span> 
      <div className="advantage-item-text">
        <div>Удобный поиск </div>
        <span className="advantage-item-two">Находите парковки по выгодной цене, расположению и доступности — найдите идеальный вариант за секунды.</span>
      </div>
    </div>
    <div className="empty-cell"></div>
    <div className="empty-cell"></div>
    <div className="advantage-item" data-aos="fade-left">      
      <span className="advantage-number">4</span> 
      <div className="advantage-item-text">
        <div>Круглосуточная поддержка </div>
        <span className="advantage-item-two">Мы всегда на связи — если возник вопрос или проблема, просто напишите нам в чат.</span>
      </div>
    </div>
    <div className="advantage-item" data-aos="fade-right">      
      <span className="advantage-number" >5</span> 
      <div className="advantage-item-text">
        <div>Большой выбор парковок </div>
        <span className="advantage-item-two">Более 500 парковок по России и СНГ — вы точно найдёте свободное место рядом.
        </span>
      </div>
    </div>
    <div className="empty-cell"></div>
    <div className="empty-cell"></div>
    <div className="advantage-item" data-aos="fade-left">      
      <span className="advantage-number">6</span> 
      <div className="advantage-item-text">
        <div>Приятные цены </div>
        <span className="advantage-item-two">Никаких переплат — только актуальные цены и выгодные предложения от партнёров.</span>
      </div>
    </div>
    </div>
</section>

            {/* 2. Как работает приложение */}
      <section className="how-it-works">
        <h2 data-aos="fade-right">Как работает QuickPark?</h2>
        <div className="steps">

          <div className="stepsImg" data-aos="fade-down">
            <img src="laptop1.png"></img>
            <div className="step">Шаг 1: Найдите парковку!</div>
          </div>
          
          <div className="stepsImg" data-aos="fade-down" data-aos-duration="1500">
            <img src="laptop2.png"></img>
            <div className="step">Шаг 2: Выберите место!</div>
          </div>

          <div className="stepsImg" data-aos="fade-down" data-aos-duration="3000">
            <img src="laptop3.png"></img>
            <div className="step">Шаг 3: Оплатите и припаркуйтесь!</div>
          </div>

        </div>
      </section>
      {/* 5. Отзывы пользователей */}
      <section className="reviews">
        <h2 data-aos="fade-right">Отзывы наших пользователей</h2>
        <div className="review-cards">
          <div className="review-card" data-aos="fade-right">
            <p>"Очень удобно находить парковку рядом с работой!"</p>
            <span>– Анна, Ростов-на-Дону</span>
          </div>
          <div className="review-card" data-aos="fade-left">
            <p>"Экономлю время каждый день благодаря QuickPark!"</p>
            <span>– Иван, Ростов-на-Дону</span>
          </div>
        </div>
      </section>

      
{/* 6. Блок для владельцев парковок */}
<section className="owner-invite">
  <img src="background-block-down.png" alt="Фон" className="background-image" />
  <div className="owner-content">
    <h1 data-aos="fade-right">У вас есть своя парковка?</h1>
    <p data-aos="fade-right">Подключите парковку к «QuickPark» и начните зарабатывать</p>
    <button onClick={() => navigate('/owners')} className="shine-button">
      Подключить парковку <span className="shine-effect"></span>
    </button>
  </div>
</section>
<button
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        ↑
      </button>

    </main>
    
  );
}

export default Home;
