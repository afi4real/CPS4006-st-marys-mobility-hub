import React from 'react';
import homeImg from '../assets/home.png';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <img src = {homeImg} alt = "Journey" className = "home-img" />
      <h2>Plan Your Journey with SMUMH</h2>
      <p>
        Welcome to the St Mary's Urban Mobility Hub. Whether you commute daily or travel occasionally, 
        we help you compare travel options, understand service updates, and choose the best route.
      </p>
      <div className="tips">
        <h3>Travel Tips</h3>
        <ul>
          <li>Check live updates before you leave.</li>
          <li>Consider cycling for short distances – it's healthy and eco‑friendly.</li>
          <li>Use our fare estimator to budget your trip.</li>
          <li>Walking is free and great for your well‑being.</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;