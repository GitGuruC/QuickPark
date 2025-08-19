import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../header/HeaderStyle.css';

function Header() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null); // реф для выпадающего меню
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const handleCabinet = () => {
    navigate('/profile');
    setMenuOpen(false);
  };

  // Закрытие меню при клике вне области
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="header-left">
        <Link to="/home" className="logo">QuickPark</Link>
      </div>

      <nav className="nav-links">
  <Link to="/parkings" className="nav-link" title="Парковки">
    <i className="fas fa-car"></i>
    <span className="nav-text">Парковки</span>
  </Link>
  <Link to="/owners" className="nav-link" title="Владельцам парковки">
    <i className="fas fa-key"></i>
    <span className="nav-text">Владельцам</span>
  </Link>
  <Link to="/contacts" className="nav-link" title="Контакты">
    <i className="fas fa-envelope"></i>
    <span className="nav-text">Контакты</span>
  </Link>
</nav>


      <div className="header-right">
        {user ? (
          <div className="user-menu-container" ref={menuRef}>
            <span className="user-info" onClick={toggleMenu} title="Профиль">
  <i className="fas fa-user-circle"></i>
  <span className="nav-text">{user.username}</span>
</span>

            {menuOpen && (
              <div className="dropdown-menu">
                <button onClick={handleCabinet}>Личный кабинет</button>
                <button onClick={handleLogout}>Выйти</button>
              </div>
            )}
          </div>
        ) : (
          <span className="user-info">Гость</span>
        )}
      </div>
    </header>
  );
}

export default Header;
