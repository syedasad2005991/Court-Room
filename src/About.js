import React from 'react'
import { Link } from 'react-router-dom'
import './about.css'

export default function about() {
  return (
    <div>
        
  <header>
    <div className="header-left">
      <h1>LEAGLE</h1>
      <img
        src="./images/PHOTO-2024-08-31-23-04-52 2.jpg"
        alt="Leagle Logo"
        className="logo"
      />
    </div>
    <nav className="header-right">
    <Link to="/"><button className="nav-button">Home</button></Link>
          <Link to="/about"><button className="nav-button">About us</button></Link>
          <Link to="/login"><button className="nav-button">Login/Signup</button></Link>
          <Link to="/leaderboard"><button className="nav-button">Leaderboard</button></Link>
    </nav>
  </header>
  <section className="about-us-section">
    <h2>About Us</h2>
    <p>
      Welcome to <strong>Leagle</strong>, where we strive to bring
      constitutional education to everyone, regardless of age, background, or
      location. Our goal is to make learning about your constitutional rights
      fun, engaging, and easy to understand.
    </p>
    <p>
      At Leagle, we believe that an informed society is an empowered society.
      Through interactive games, stories, and quizzes, we aim to provide a
      platform for citizens to gain a deeper understanding of their legal rights
      and responsibilities. Our team is passionate about fostering a community
      of active, informed citizens who can take control of their legal knowledge
      in a fun and interactive way.
    </p>
    <h3>Our Story</h3>
    <p>
      Leagle was founded with a vision to bridge the gap between citizens and
      their constitutional knowledge. In a world where legal literacy is often
      limited, we sought to create an engaging, accessible platform that
      transforms complex constitutional principles into enjoyable experiences.
      Whether it's through our innovative games or animated stories, we are
      dedicated to making legal education something people of all ages can
      enjoy.
    </p>
  </section>
  <footer>
    <div className="footer-content">
    <Link to="termsandcondition"><button className="nav-button">Termsandcondition</button></Link>
          |
          <Link to="privacypolicy"><button className="nav-button">Privacypolicy</button></Link> | Leagle © 2024 | Powered by
      AKHAYAGUNA TM
    </div>
  </footer>


    </div>
  )
}
