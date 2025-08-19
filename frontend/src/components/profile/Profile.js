import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Profile.css';

function Profile() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [car_number, setCar_number] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [payments, setPayments] = useState([]);
  const [achievements, setAchievements] = useState({});
  const [showScrollTop, setShowScrollTop] = useState(false);


  const [visibleCount, setVisibleCount] = useState(5);
  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 5);
  };
  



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
    AOS.init({ duration: 800, once: true });
  }, []);




  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setEmail(parsedUser.email);
      setCar_number(parsedUser.car_number)
    }
  }, []);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      fetch(`http://localhost:3000/payments/user/${storedUser.id}`)
        .then((res) => res.json())
        .then((data) => setPayments(data));

      fetch(`http://localhost:3000/payments/achievements/${storedUser.id}`)
        .then((res) => res.json())
        .then((data) => setAchievements(data));
    }
  }, []);

  const handleUpdate = async () => {
    try {
      const response = await fetch('http://localhost:3000/update-profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: user.id,
          email,
          car_number,
          password,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setMessage('Профиль успешно обновлен');
        localStorage.setItem('user', JSON.stringify(data.user));
      } else {
        setMessage(data.message || 'Ошибка при обновлении');
      }
    } catch (error) {
      setMessage('Ошибка запроса');
    }
  };

  const getClassName = (flag) => flag ? '' : 'disabled';


  return (
    <main className="profile-container">
      <h1 data-aos="fade-down">Личный кабинет</h1>
      <section className="profile-flex">
        <section className="change-form">
          <h2 data-aos="fade-right">Изменение данных</h2>
          {user ? (
            <>
              <label data-aos="fade-right">
                <span>Email:</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label data-aos="fade-right">
                <span>Новый пароль:</span>
                <input
                  type="password"
                  value={password}
                  placeholder="Оставьте пустым, если не менять"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
               <label data-aos="fade-right">
                <span>Номер машины:</span>
                <input
                  type="text"
                  value={car_number}
                  onChange={(e) => setCar_number(e.target.value)}
                />
              </label>
              <button data-aos="fade-right" onClick={handleUpdate}>Сохранить изменения</button>
              <p>{message}</p>
            </>
          ) : (
            <p>Загрузка...</p>
          )}
        </section>

        <section className="achievements">
          <h3 data-aos="fade-left">Достижения</h3>
          <div className="achievement-icon" data-aos="fade-left">
            <div className="img-flex-achivments">
              <div className={`achivment-item ${getClassName(achievements.onePlace)}`}>
                <img src="ach1.png" id="ach4" alt="1 место" />
                <h6>Оплати 1 место</h6>
              </div>
              <div className={`achivment-item ${getClassName(achievements.tenPlaces)}`}>
                <img src="ach2.png" id="ach5" alt="10 мест" />
                <h6>Оплати 10 мест</h6>
              </div>
              <div className={`achivment-item ${getClassName(achievements.thirtyPlaces)}`}>
                <img src="ach3.png" id="ach6" alt="30 мест" />
                <h6>Оплати 30 мест</h6>
              </div>
            </div>

            <div className="img-flex-achivments">
              <div className={`achivment-item ${getClassName(achievements.threeHours)}`}>
                <img src="ach4.png" id="ach1" alt="3 часа" />
                <h6>Паркуйся 3 часа</h6>
              </div>
              <div className={`achivment-item ${getClassName(achievements.fifteenHours)}`}>
                <img src="ach5.png" id="ach2" alt="15 часов" />
                <h6>Паркуйся 15 ч.</h6>
              </div>
              <div className={`achivment-item ${getClassName(achievements.fiftyHours)}`}>
                <img src="ach6.png" id="ach3" alt="50 часов" />
                <h6>Паркуйся 50 ч.</h6>
              </div>
            </div>

            <div className={`achivment-item ${getClassName(achievements.allAchievements)}`}>
              <img src="ach7.png" id="ach7" className="achievement-icon-three" alt="все достижения" />
              <h6>Собери все достижения</h6>
            </div>
          </div>
        </section>
      </section>

      <section className="history-pay">
        <h2 data-aos="fade-down">История оплат</h2>
        <ul data-aos="fade-down">
  {payments.slice(0, visibleCount).map((payment) => (
    <li key={payment.id}>
      Парковка: <strong>{payment.parking_area_name}</strong><br />
      Место: {payment.parking_spot_id}, Сумма: {payment.amount}₽<br />
      Время: {new Date(payment.payment_time).toLocaleString()}
    </li>
  ))}
</ul>


      </section>
      <button
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        ↑
      </button>
      {visibleCount < payments.length && (
  <button
    className="shine-button show-more-button"
    onClick={handleShowMore}
  >
    Показать ещё<span className="shine-effect"></span>
  </button>
)}
    </main>
  );
}

export default Profile;
