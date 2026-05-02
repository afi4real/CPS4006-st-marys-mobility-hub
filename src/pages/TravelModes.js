import React from 'react';
import busImg from '../assets/bus.png';
import railImg from '../assets/rail.png';
import cyclingImg from '../assets/cycling.png';
import walkingImg from '../assets/walking.png';
import './TravelModes.css';

const modesData = [
  {
    name: 'Bus',
    image: busImg,
    description: 'Affordable and extensive network across the city.',
    benefits: 'Frequent services, dedicated lanes in some areas.',
    limitations: 'Subject to traffic delays, can be crowded at peak times.'
  },
  {
    name: 'Rail',
    image: railImg,
    description: 'Fast and reliable for longer distances.',
    benefits: 'Avoids road traffic, comfortable seating.',
    limitations: 'Limited stops, may require a bus or walk to final destination.'
  },
  {
    name: 'Cycling',
    image: cyclingImg,
    description: 'Eco‑friendly and healthy way to travel.',
    benefits: 'Zero emissions, improves fitness, often faster in congested areas.',
    limitations: 'Weather dependent, requires secure parking.'
  },
  {
    name: 'Walking',
    image: walkingImg,
    description: 'The most basic and cost‑free mode.',
    benefits: 'No cost, good for health, zero environmental impact.',
    limitations: 'Slow for long distances, not practical in bad weather.'
  }
];

function TravelModes() {
  return (
    <div className="travel-modes">
      <h2>Travel Modes</h2>
      <div className = "modes-grid">
        {modesData.map((mode, index) => (
          <div key={index} className="mode-card">
            <img src = {mode.image} alt = {mode.name} className = "mode-img" />
            <h3>{mode.name}</h3>
            <p><strong>Description:</strong> {mode.description}</p>
            <p><strong>Benefits:</strong> {mode.benefits}</p>
            <p><strong>Limitations:</strong> {mode.limitations}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TravelModes;