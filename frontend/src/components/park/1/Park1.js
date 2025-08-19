import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Park1Style.css';
import { Navigate } from 'react-router-dom';
import { useNavigate, Link } from 'react-router-dom'; // добавил Link
const Park1 = ({ parkingSpotId }) => {
  let mapInstance = null;
  const [parkingSpots, setParkingSpots] = useState([]);
  const [error, setError] = useState('');
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [reservationTime, setReservationTime] = useState(1);
  const [timers, setTimers] = useState({});
  const coordinates = [47.209143, 39.628248];
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const navigate = useNavigate();
  // Scroll to top button visibility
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

  // Initialize AOS animation
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Initialize Yandex Map
  useEffect(() => {
    fetchParkingSpots();

    if (window.ymaps) {
      window.ymaps.ready(() => {
        if (!mapInstance) {
          mapInstance = new window.ymaps.Map('map', {
            center: coordinates,
            zoom: 18,
          });

          const placemark = new window.ymaps.Placemark(coordinates, {
            balloonContent: 'Парковка на Коммунистическом проспекте, 32/1',
          });

          mapInstance.geoObjects.add(placemark);
        }
      });
    }
  }, []);


  const fetchParkingSpots = async () => {
    try {
      const response = await axios.get('http://localhost:3000/parking/first-parking');
      const spots = response.data;
      setParkingSpots(spots);

      const newTimers = {};
      const now = new Date();


spots.forEach((spot) => {
  
  const activeReservation = spot.reservations && spot.reservations.length > 0 ? spot.reservations[0] : null;

  if (activeReservation && activeReservation.is_occupied && activeReservation.reservation_time > 0 && activeReservation.reservation_start_time) {
    const startTime = new Date(activeReservation.reservation_start_time);
    const endTime = new Date(startTime.getTime() + activeReservation.reservation_time * 60 * 1000);
    const remainingSeconds = Math.floor((endTime - now) / 1000);

    if (remainingSeconds > 0) {
      newTimers[spot.id] = remainingSeconds;
    } else {
      newTimers[spot.id] = 0;
    }
  }
});


      setTimers(newTimers);
    } catch (error) {
      console.error('Ошибка при загрузке данных:', error);
      setError('Не удалось загрузить данные о парковке');
    }
  };

  // Update timers every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTimers((prevTimers) => {
        const updatedTimers = {};
        for (const spotId in prevTimers) {
          const time = prevTimers[spotId];
          updatedTimers[spotId] = time > 0 ? time - 1 : 0;
        }
        return updatedTimers;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Update parking spots status based on timers
  useEffect(() => {
    const updatedSpots = parkingSpots.map((spot) => {
      if (spot.is_occupied && timers[spot.id] === 0) {
        return { ...spot, is_occupied: false };
      }
      return spot;
    });
    setParkingSpots(updatedSpots);
  }, [timers]);

  // Handle reservation and payment
  const handleReservation = async () => {
    if (selectedSpot && reservationTime > 0) {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user || !user.id) {
          alert('Пользователь не авторизован');
          return;
        }
        const userId = user.id;
        const amount = reservationTime * 110; // 110 руб/час
        const parking_area_id = 1;
        // 1. Отправляем данные о платеже
        const paymentResponse = await axios.post('http://localhost:3000/payments/create', {
          user_id: userId,
          parking_spot_id: selectedSpot,
          amount,
        });


        console.log('Payment response:', paymentResponse.data);

        // 2. Резервируем место
        await axios.patch(`http://localhost:3000/parking/reserve/${selectedSpot}`, {
          parking_area_id,
          amount,
          reservationTime,
          user_id: userId
        });

        setSelectedSpot(null);
        setReservationTime(1);
        setTimeout(fetchParkingSpots, 500); // обновление мест

      } catch (error) {
        console.error('Ошибка при бронировании/оплате:', error.response || error.message || error);
        alert('Ошибка при бронировании или оплате');
      }
    }
  };

  // Format time in minutes and seconds
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Handle closing the reservation form
  const handleCloseForm = () => {
    setSelectedSpot(null); // Скрыть форму бронирования
    setShowOverlay(false); // Скрыть затемнение
  };

  // Handle parking spot click
  const handleSpotClick = (spotId) => {
    if (selectedSpot === spotId) {
      setSelectedSpot(null); // Если клик на уже выбранное место, то скрыть форму
      setShowOverlay(false); // Скрыть затемнение
    } else {
      setSelectedSpot(spotId);
      setShowOverlay(true); // Показать затемнение
    }
  };
const [comments, setComments] = useState([]);
const [newComment, setNewComment] = useState('');
const [commentsError, setCommentsError] = useState('');
const parkingAreaId = 1;
const fetchComments = async () => {
  try {
    const response = await axios.get(`http://localhost:3000/comments?${parkingAreaId}`, {
      params: {
        parking_area_id: parkingAreaId,
      },
    });
    setComments(response.data);
  } catch (error) {
    setCommentsError('Не удалось загрузить комментарии');
    console.error(error);
  }
};

useEffect(() => {
  fetchComments();

}, []);
const handleAddComment = async () => {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || !user.id) {
      alert('Пользователь не авторизован');
      return;
    }

    if (newComment.trim() === '') {
      alert('Комментарий не может быть пустым');
      return;
    }

    await axios.post('http://localhost:3000/comments', {
      user_id: user.id,
      content: newComment.trim(),
      parking_area_id: parkingAreaId,
    });

    setNewComment('');
    fetchComments(); // обновить список после добавления
  } catch (error) {
    alert('Ошибка при добавлении комментария');
    console.error(error);
  }
};

const [currentUserId, setCurrentUserId] = useState(null);
useEffect(() => {
  const userData = localStorage.getItem('user');
  if (userData) {
    const user = JSON.parse(userData);
    setCurrentUserId(user.id);
  }
}, []);


  return (

    
    <div className="homePark1">
    <div className="ownerBtn">
      {currentUserId === 25 && (
      <button onClick={() => navigate('/statement')} className="owner-button">
      Отчет
      </button>
      )}
    </div>

      <div className="parking-info">
        <h2 data-aos="fade-right">Автомобильная парковка</h2>
        <p data-aos="fade-left">Коммунистический просп., 32/1, Ростов-на-Дону</p>
        <p data-aos="fade-up">Цена: 110 ₽/час</p>
        <div className="imgParking">
          <img src='sovet2.jpg' alt="Park Image 1" data-aos="flip-left"/>
          <img src='sovet1.webp' alt="Park Image 2" data-aos="flip-left"/>
          <img src='sovet3.webp' alt="Park Image 3" data-aos="flip-left"/>
        </div>
      </div>

      <div className="map-container">
        <h2 data-aos="fade-right">Местоположение парковки</h2>
        <div id="map" data-aos="zoom-in"></div>
      </div>

      {error && <p className="error-text">{error}</p>}

      <div className="parkings-tariff-park">
        <h2 className="parkings-tariff-park-h2" data-aos="fade-right">Тарифы</h2>
        <div className="parkings-tariff-item-park" data-aos="fade-right">
          <span>ЧАС</span><span>110 ₽</span>
        </div>

        <div className="parkings-tariff-item-park" data-aos="fade-right">
          <span>12 часов</span><span>1 320 ₽</span>
        </div>

        <div className="parkings-tariff-item-park" data-aos="fade-right">
          <span>СУТКИ (24 ЧАСА)</span><span>2 640 ₽</span>
        </div>

        <div className="parkings-tariff-item-park" data-aos="fade-right">
          <span>10 ДНЕЙ</span><span>26 400 ₽</span>
        </div>

        <div className="parkings-tariff-item-park" data-aos="fade-right">
          <span>МЕСЯЦ (30 ДНЕЙ)</span><span>79 200 ₽</span>
        </div>
      </div>

<div className="parking-lot">
  <h2 data-aos="fade-right">Доступные парковочные места</h2>
  <div className="parking-spots" data-aos="zoom-in">
    {parkingSpots.length > 0 ? (
      parkingSpots.map((spot) => {
        const activeReservation = spot.reservations && spot.reservations.length > 0 ? spot.reservations[0] : null;
        const isOccupied = activeReservation ? activeReservation.is_occupied : false;
        const remainingTime = timers[spot.id] || 0;
        const carNumber = activeReservation?.user?.car_number;
        console.log(parkingSpots);
        return (
          <div
            key={spot.id}
            className={`parking-spot ${isOccupied ? 'occupied' : 'free'} ${selectedSpot === spot.id ? 'selected' : ''}`}
            onClick={() => handleSpotClick(spot.id)}
          >
            <p>Место №{spot.spot_number}</p>
            
            {isOccupied ? (
              
              <p className="timer-text"><span>{carNumber}</span><br></br>⏳{formatTime(remainingTime)}</p>
              
            ) : (
              <p>Свободно</p>
            )}
          </div>
        );
      })
    ) : (
      <p>Нет доступных парковочных мест</p>
    )}
  </div>
      </div>

      {selectedSpot !== null && (
        <div className="reservation-modal">
          <div className="reservation-form">
            <h3>Забронировать место №{parkingSpots.find(spot => spot.id === selectedSpot)?.spot_number}</h3>
            <label>Час:</label>
            <input
              type="number"
              min="1"
              max="60"
              value={reservationTime}
              onChange={(e) => setReservationTime(Number(e.target.value))}
            />
            <button onClick={handleReservation} className="pay-button">💳 Оплатить</button>
            <button className="close-button" onClick={handleCloseForm}>❌ Закрыть</button>
          </div>
        </div>
      )}

<div className="comments-section" data-aos="fade-up">
  <h2>Комментарии</h2>
  {commentsError && <p className="error-text">{commentsError}</p>}
  {comments.length === 0 && <p>Комментариев пока нет</p>}
  <ul className="comments-list">
    {comments.map((comment) => (
      <li key={comment.id} className="comment-item">
        <p><b>Пользователь {comment.user?.username}:</b> {comment.content}</p>
        <small>{new Date(comment.created_at).toLocaleString()}</small>
      </li>
    ))}
  </ul>

  <div className="add-comment">
    <textarea
      placeholder="Оставьте комментарий..."
      value={newComment}
      onChange={(e) => setNewComment(e.target.value)}
      rows={3}
    />
    <button onClick={handleAddComment}>Добавить комментарий</button>
  </div>
</div>

      <button
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </div>
  );
};

export default Park1;
