import React from 'react'
import { Link } from 'react-router-dom'
import './home.css'

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './style.css'

export default function Home() {

  return (
    <div>
      <header >
        <div className="header-content">
          <div className="logo-text">
            <h1 className="logo">Leagle</h1>
            <img
              src="./images/bg1.jpg"
              alt="Logo"
              className="logo-img"
            />
          </div>
          <nav className='navh' >
            <Link to="/about"><button className="nav-button">About Us</button></Link>
            <Link to="/login"><button className="nav-button">Login/Signup</button></Link>
            <Link to="/chatbot"><button className="nav-button">Chatbot</button></Link>
            <Link to="/leaderboard"><button className="nav-button">Leaderboard</button></Link>

          </nav>
        </div>
      </header>
      <main>

        <div className="slider-container">
          <Swiper
            spaceBetween={30}
            centeredSlides={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper"
          >
            <SwiperSlide>
              <div className="slide">
                {/* <a href="storygame.html"> */}
                <Link to="storygame">
                  <img
                    style={{ width: '100%' }}
                    src="./images/Screenshot 2024-08-31 at 5.11.20ΓÇ»PM.png"
                    alt="Slide 1"
                  />
                </Link>
                {/* </a> */}
                <div className="description">
                  Experience our immersive Story-Based Game, where you solve thrilling
                  legal scenarios through interactive storytelling.
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slide">
                <Link to="senariogame">
                  <img
                    style={{ width: '100%' }}
                    src="./images/Screenshot 2024-09-19 at 4.41.03ΓÇ»AM.png"
                    alt="Slide 2"
                  />
                </Link>
                <div className="description">
                  Challenge your understanding with our Situation-Based Game, where
                  you navigate complex legal situations and make crucial decisions.
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slide">
              <Link to="quiz-game">
                  <img style={{width:'100%'}}src="./images/quizUI.png" alt='Slide 3'/>
                </Link>
                <div className="description">
                  Test your knowledge with our Quiz Game, featuring questions on
                  constitutional law to enhance your understanding.
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        <footer className="main-footer">
          <div className="footer-content">
            <div className="our-vision">
              <h2>Our Vision</h2>
              <p className='phome'>
                Our vision is to create a nation where every individual, regardless
                of age or background, is equipped with the knowledge to exercise
                their rights and participate fully in the democratic process. We aim
                to be the leading platform for constitutional education, recognized
                for its innovation, inclusivity, and user-friendly design.
              </p>
            </div>
            <div className="our-mission">
              <h2>Our Mission</h2>
              <p className='phome'>
                Our mission is to empower citizens of all ages with a deep
                understanding of their constitutional rights and responsibilities.
                Through engaging games, animated videos, and interactive quizzes, we
                strive to make constitutional literacy accessible, enjoyable, and
                easy to grasp for everyone, fostering a more informed and active
                community.
              </p>
            </div>
          </div>
        </footer>
      </main>
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-text">
            <Link to="termsandcondition"><button className="fbutton">Termsandcondition</button></Link>
            <Link to="privacypolicy"><button className="fbutton">Privacypolicy</button></Link>
            |<span>Leagle © 2024</span> |
            <span>Powered by Court Room</span>
          </div>
        </div>
      </footer>


    </div>
  )
}
