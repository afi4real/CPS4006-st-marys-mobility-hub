import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import TravelModes from './pages/TravelModes';
import FareEstimator from './pages/FareEstimator';
import CompareJourneys from './pages/CompareJourneys';
import LiveUpdates from './pages/LiveUpdates';
import Sustainability from './pages/Sustainability';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/travel-modes" element={<TravelModes />} />
            <Route path="/fare-estimator" element={<FareEstimator />} />
            <Route path="/compare" element={<CompareJourneys />} />
            <Route path="/live-updates" element={<LiveUpdates />} />
            <Route path="/sustainability" element={<Sustainability />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;