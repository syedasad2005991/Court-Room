import React from 'react'
import { Link } from 'react-router-dom'
import './leaderboard.css'

export default function leaderboard() {
  return (
    <div><>
    <header>
      <div className="header-content">
        <div className="logo-text">
          <span className="logo">Leagle</span>
          <img
            src="./images/PHOTO-2024-08-31-23-04-52 2.jpg"
            alt="Logo"
            className="logo-img"
          />
        </div>
        <nav>
        <Link to="/"><button className="nav-button">Home</button></Link>
          <Link to="/about"><button className="nav-button">About us</button></Link>
          <Link to="/login"><button className="nav-button">Login/Signup</button></Link>
          <Link to="/leaderboard"><button className="nav-button">Leaderboard</button></Link>
        </nav>
      </div>
    </header>
    <main>
      <div className="leaderboard-container">
        <h1>Leaderboard</h1>
        <table id="leaderboard">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Score</th>
            </tr>
          </thead>
                 <tbody>
    <tr>
      <td>1</td>
      <td>Alice Johnson</td>
      <td>980</td>
    </tr>
    <tr>
      <td>2</td>
      <td>Bob Smith</td>
      <td>920</td>
    </tr>
    <tr>
      <td>3</td>
      <td>Charlie Brown</td>
      <td>890</td>
    </tr>
    <tr>
      <td>4</td>
      <td>Diana Prince</td>
      <td>860</td>
    </tr>
    <tr>
      <td>5</td>
      <td>Edward Norton</td>
      <td>830</td>
    </tr>
    <tr>
      <td>6</td>
      <td>Fiona Green</td>
      <td>800</td>
    </tr>
    <tr>
      <td>7</td>
      <td>George Martin</td>
      <td>780</td>
    </tr>
    <tr>
      <td>8</td>
      <td>Hannah Lee</td>
      <td>750</td>
    </tr>
    <tr>
      <td>9</td>
      <td>Ivy Thomas</td>
      <td>720</td>
    </tr>
    <tr>
      <td>10</td>
      <td>James Wilson</td>
      <td>700</td>
    </tr>
  </tbody>
        </table>
      </div>
    </main>
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-text">
        <Link to="termsandcondition"><button className="fbutton">Termsandcondition</button></Link>
          |
          <Link to="privacypolicy"><button className="fbutton">Privacypolicy</button></Link>{" "}
          |<span>Leagle © 2024</span> |
          <span>Powered by AKHAYAGUNA TM</span>
        </div>
      </div>
    </footer>
  </>
  </div>
  )
}
