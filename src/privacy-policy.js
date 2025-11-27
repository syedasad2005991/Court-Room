import React from 'react'
import { Link } from 'react-router-dom'
import './privacy policy.css'

export default function privacypolicy() {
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
      <div className="privacy-container">
        <h1>Privacy Policy</h1>
        <section className="privacy-section">
          <h2>Introduction</h2>
          <p className='phome'>
            At Leagle, we are committed to protecting your privacy. This Privacy
            Policy explains how we collect, use, disclose, and safeguard your
            information when you visit our website. Please read this policy
            carefully. If you do not agree with the terms of this Privacy Policy,
            please do not access the site.
          </p>
        </section>
        <section className="privacy-section">
          <h2>Information We Collect</h2>
          <p className='phome'>
            We may collect information from you in a variety of ways. The
            information we may collect includes:
          </p>
          <ul>
            <li>
              <strong>Personal Data:</strong> Information such as your name, email
              address, and any other details you provide when creating an account
              or using our services.
            </li>
            <li>
              <strong>Non-personal Data:</strong> Information that does not
              personally identify you, such as anonymous usage data, referring
              URLs, and general website interaction data.
            </li>
          </ul>
        </section>
        <section className="privacy-section">
          <h2>How We Use Your Information</h2>
          <p className='phome'>We may use the information we collect from you to:</p>
          <ul>
            <li>Provide, operate, and maintain our website and services</li>
            <li>Improve, personalize, and expand our website</li>
            <li>
              Communicate with you, including for customer service, updates, and
              marketing purposes
            </li>
            <li>
              Monitor and analyze trends and usage to improve user experience
            </li>
            <li>Prevent fraudulent activities and secure your account</li>
          </ul>
        </section>
        <section className="privacy-section">
          <h2>Sharing Your Information</h2>
          <p className='phome'>
            We do not sell or rent your personal information to third parties.
            However, we may share your information with:
          </p>
          <ul>
            <li>
              <strong>Service Providers:</strong> We may share your data with
              third-party vendors to help us operate our website or provide
              services.
            </li>
            <li>
              <strong>Legal Requirements:</strong> We may disclose your
              information to comply with legal obligations or in response to valid
              legal processes.
            </li>
          </ul>
        </section>
        <section className="privacy-section">
          <h2>Cookies and Tracking Technologies</h2>
          <p className='phome'>
            We use cookies and similar tracking technologies to track the activity
            on our website and store certain information. You can choose to
            disable cookies through your browser settings, but this may affect
            your ability to use certain features of our site.
          </p>
        </section>
        <section className="privacy-section">
          <h2>Data Security</h2>
          <p className='phome'>
            We use reasonable security measures to protect your personal
            information. However, please note that no method of transmission over
            the Internet, or method of electronic storage, is 100% secure, and we
            cannot guarantee its absolute security.
          </p>
        </section>
        <section className="privacy-section">
          <h2>Your Rights</h2>
          <p className='phome'>
            Depending on your location, you may have certain rights regarding your
            personal data, including:
          </p>
          <ul>
            <li>The right to access the information we hold about you</li>
            <li>
              The right to request correction or deletion of your personal
              information
            </li>
            <li>
              The right to object to or restrict the processing of your data
            </li>
            <li>The right to withdraw your consent at any time</li>
          </ul>
        </section>
        <section className="privacy-section">
          <h2>Changes to This Privacy Policy</h2>
          <p className='phome'>
            We may update this Privacy Policy from time to time. Any changes will
            be posted on this page with an updated date at the top of the policy.
            We encourage you to review this page periodically for any updates.
          </p>
        </section>
        <section className="privacy-section">
          <h2>Contact Us</h2>
          <p className='phome'>
            If you have any questions about this Privacy Policy, please contact us
            at:
          </p>
          <p className='phome'>Email: support@LEAGLE.com</p>
          <p className='phome'>Address: Prayagraj </p>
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
