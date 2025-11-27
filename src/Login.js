import React from 'react'
import { Link } from 'react-router-dom'
import './login.css'

export default function login() {
  return (
    <div><>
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
    <section className="login-section">
      <div className="form-container">
        {/* Toggle Buttons for Login/Signup */}
        <div className="toggle-buttons">
          <button className="toggle-btn" onclick="showLogin()">
            Login
          </button>
          <button className="toggle-btn" onclick="showSignup()">
            Signup
          </button>
        </div>
        {/* Login Form */}
        <form id="login-form" className="input-group">
          <input
            type="email"
            className="input-field"
            placeholder="Email"
            required=""
          />
          <input
            type="password"
            className="input-field"
            placeholder="Password"
            required=""
          />
          <button type="submit" className="submit-btn">
            Login
          </button>
        </form>
        {/* Signup Form
        <form id="signup-form" className="input-group hidden">
          <input
            type="text"
            className="input-field"
            placeholder="Full Name"
            required=""
          />
          <input
            type="email"
            className="input-field"
            placeholder="Email"
            required=""
          />
          <input
            type="password"
            className="input-field"
            placeholder="Password"
            required=""
          />
          <button type="submit" className="submit-btn">
            Signup
          </button>
        </form> */}
      </div>
    </section>
    <footer>
      <div className="footer-content">
      <Link to="termsandcondition"><button className="nav-button">Termsandcondition</button></Link>
          |
          <Link to="privacypolicy"><button className="nav-button">Privacypolicy</button></Link> | Leagle © 2024 | Powered by
        AKSHAYAGUNA TM
      </div>
    </footer>
  </>
  </div>
  )
}
