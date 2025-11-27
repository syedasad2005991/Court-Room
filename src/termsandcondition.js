import React from 'react'
import { Link } from 'react-router-dom'
import './terms and conditon.css'

export default function termsandcondition() {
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
      <div className="terms-container">
        <h1>Terms and Conditions</h1>
        <section className="terms-section">
          <h2>Introduction</h2>
          <p className='phome'>
            Welcome to Leagle. By accessing or using our website, you agree to
            comply with and be bound by the following terms and conditions. If you
            do not agree with these terms, please do not use our website.
          </p>
        </section>
        <section className="terms-section">
          <h2>Changes to Terms</h2>
          <p className='phome'>
            We reserve the right to update or modify these terms and conditions at
            any time without prior notice. Your continued use of the website
            following any changes constitutes acceptance of those changes.
          </p>
        </section>
        <section className="terms-section">
          <h2>Use of Website</h2>
          <p className='phome'>
            You agree to use our website for lawful purposes only. You must not
            use the website in any way that may damage, disable, overburden, or
            impair the website or interfere with any other party's use of the
            website.
          </p>
        </section>
        <section className="terms-section">
          <h2>Disclaimer of Liability</h2>
          <p className='phome'>
            The information provided on this website is for general informational
            purposes only. We do not make any warranties about the completeness,
            reliability, or accuracy of the information. We are not responsible
            for any actions you take based on the information provided on our
            website.
          </p>
          <p className='phome'>
            In no event shall we be liable for any loss or damage, including but
            not limited to, indirect or consequential loss or damage, or any loss
            or damage whatsoever arising from loss of data or profits arising out
            of, or in connection with, the use of this website.
          </p>
        </section>
        <section className="terms-section">
          <h2>Legal Compliance</h2>
          <p className='phome'>
            Our website and its services are governed by and construed in
            accordance with the laws of [Your Country]. We make no representation
            that the content on our website is appropriate or available for use in
            locations outside [Your Country].
          </p>
          <p className='phome'>
            We are not responsible for any changes to laws or regulations that may
            affect the use of our website. You are responsible for ensuring that
            your use of our website complies with any applicable local laws.
          </p>
        </section>
        <section className="terms-section">
          <h2>Contact Information</h2>
          <p className='phome'>
            If you have any questions about these terms and conditions, please
            contact us at:
          </p>
          <p className='phome'>Email: support@lEAGLE.com</p>
          <p className='phome'>Address: prayagraj</p>
        </section>
      </div>
    </main>
  
      <div className="footer-content">
        <div className="footer-text">
        <Link to="termsandcondition"><button className="fbutton">Termsandcondition</button></Link>
          |
          <Link to="privacypolicy"><button className="fbutton">Privacypolicy</button></Link>
          |<span className='fbutton'>Leagle © 2024</span> |
          <span className='fbutton'>Powered by Polymath Technologies Pvt. Limited TM</span>
        </div>
      </div>
    
  </>
  </div>
  )
}
