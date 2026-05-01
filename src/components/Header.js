import React from 'react';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="logo">
        {/*taking logo from assests*/}
        <img src={logo} alt="logo" className="logo-img" />
        <h1>St Mary's Urban Mobility Hub</h1>
      </div>
      <nav>
        {/*page link*/}
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;