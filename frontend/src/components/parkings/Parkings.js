import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ParkingsCSS.css'
import AOS from 'aos';
import 'aos/dist/aos.css';
function Parkings() {
    const navigate = useNavigate();

    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);

    return(
    <div className="parkings-container">
        <div className="parkings-main">
            <section className="parkings-item-left">
                <img src="sovet2.jpg" className="parking-img-item" data-aos="fade-right"></img>
                <div className="parkings-text">
                    <h1 data-aos="fade-left" className="parkings-text-h1">Автомобильная парковка</h1>
                    <p data-aos="fade-left" className="parkings-text-p">Коммунистический просп., 32/1, Ростов-на-Дону</p>
                    <h3 data-aos="fade-left" className="parkings-text-h3">Тарифы</h3>
                    <div className="parkings-tariff">
                        <div className="parkings-tariff-item" data-aos="fade-left">
                            <span>ЧАС</span><span>110 ₽</span>
                        </div>

                        <div className="parkings-tariff-item" data-aos="fade-left" data-aos-duration="1000">
                            <span>12 ЧАСОВ</span><span>1 320 ₽</span>
                        </div>

                        <div className="parkings-tariff-item" data-aos="fade-left" data-aos-duration="1500">
                            <span>СУТКИ (24 ЧАСА)</span><span>2 640 ₽</span>
                        </div>

                        <div className="parkings-tariff-item" data-aos="fade-left" data-aos-duration="2000">
                            <span>10 ДНЕЙ</span><span>26 400 ₽</span>
                        </div>

                        <div className="parkings-tariff-item" data-aos="fade-left" data-aos-duration="2500">
                            <span>МЕСЯЦ (30 ДНЕЙ)</span><span>79 200 ₽</span>
                        </div>
                    </div>

                    <div className="parkings-tariff-button" data-aos="fade-left" data-aos-duration="3000">
                        <button onClick={() => navigate('/park1')} className="shine-button parkings-tariff-button-item">Перейти<span className="shine-effect"></span></button>
                    </div>
                </div>
            </section>

            <section className="parkings-item-right">
                <div className="parkings-text">
                    <h1 data-aos="fade-right" className="parkings-text-h1">Автомобильная парковка</h1>
                    <p data-aos="fade-right" className="parkings-text-p">Большая Садовая ул., 134/157, Ростов-на-Дону</p>
                    <h3 data-aos="fade-right" className="parkings-text-h3">Тарифы</h3>
                    <div className="parkings-tariff">
                        <div className="parkings-tariff-item" data-aos="fade-right">
                            <span>ЧАС</span><span>90 ₽</span>
                        </div>

                        <div className="parkings-tariff-item" data-aos="fade-right">
                            <span>12 ЧАСОВ</span><span>1 080 ₽</span>
                        </div>

                        <div className="parkings-tariff-item" data-aos="fade-right">
                            <span>СУТКИ (24 ЧАСА)</span><span>2 160 ₽</span>
                        </div>

                        <div className="parkings-tariff-item" data-aos="fade-right">
                            <span>10 ДНЕЙ</span><span>21 600 ₽</span>
                        </div>

                        <div className="parkings-tariff-item" data-aos="fade-right">
                            <span>МЕСЯЦ (30 ДНЕЙ)</span><span>64 800 ₽</span>
                        </div>
                    </div>

                    <div className="parkings-tariff-button" data-aos="fade-right">
                        <button onClick={() => navigate('/park2')} className="shine-button parkings-tariff-button-item" >Перейти<span className="shine-effect"></span></button>
                    </div>
                </div>
                <img src="teatr1.webp" className="parking-img-item" data-aos="fade-left"></img>
            </section>

            <section className="parkings-item-left">
                <img src="voenved.jpg" className="parking-img-item" data-aos="fade-right"></img>
                <div className="parkings-text">
                    <h1 data-aos="fade-left" className="parkings-text-h1">Автостоянка платформа №1</h1>
                    <p data-aos="fade-left" className="parkings-text-p">Таганрогская ул., 151, Ростов-на-Дону</p>
                    <h3 data-aos="fade-left" className="parkings-text-h3">Тарифы</h3>
                    <div className="parkings-tariff">
                        <div className="parkings-tariff-item" data-aos="fade-left">
                            <span>ЧАС</span><span>100 ₽</span>
                        </div>

                        <div className="parkings-tariff-item" data-aos="fade-left">
                            <span>12 ЧАСОВ</span><span>1 200 ₽</span>
                        </div>

                        <div className="parkings-tariff-item" data-aos="fade-left">
                            <span>СУТКИ (24 ЧАСА)</span><span>2 400 ₽</span>
                        </div>

                        <div className="parkings-tariff-item" data-aos="fade-left">
                            <span>10 ДНЕЙ</span><span>24 000 ₽</span>
                        </div>

                        <div className="parkings-tariff-item" data-aos="fade-left">
                            <span>МЕСЯЦ (30 ДНЕЙ)</span><span>72 000 ₽</span>
                        </div>
                    </div>

                    <div className="parkings-tariff-button" data-aos="fade-left">
                        <button onClick={() => navigate('/park3')} className="shine-button parkings-tariff-button-item">Перейти<span className="shine-effect"></span></button>
                    </div>
                </div>
            </section>

        </div>
    </div>
    )
}

export default Parkings