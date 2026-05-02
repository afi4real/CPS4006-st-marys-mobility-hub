import React, { useState, useEffect } from 'react';
import './FareEstimator.css';

function FareEstimator() {
  const [distance, setDistance] = useState('');
  const [mode, setMode] = useState('bus');
  const [costRange, setCostRange] = useState(null);

  //loading last inputs
  useEffect(() => {
    const savedDistance = localStorage.getItem('fareDistance');
    const savedMode = localStorage.getItem('fareMode');
    if (savedDistance) setDistance(savedDistance);
    if (savedMode) setMode(savedMode);
  }, []);

  //saving inputs to local storage
  useEffect(() => {
    localStorage.setItem('fareDistance', distance);
    localStorage.setItem('fareMode', mode);
  }, [distance, mode]);

  const calculateFare = () => {
    const dist = parseFloat(distance);
    if (isNaN(dist) || dist <= 0) {
      alert('Enter valid distance');
      return;
    }

    let base = 0;
    let perKm = 0;

    //defining pricing according to transport mode
    if (mode === "bus") {
      base = 1.5;
      perKm = 0.25;
    } else if (mode === "rail") {
      base = 2.0;
      perKm = 0.2;
    } else if (mode === "cycling") {
      base = 0;
      perKm = 0.05; //cycle maintenance or borrowing fee
    } else {
      base = 0;
      perKm = 0;
    }

    const cost = base + dist * perKm;

    setCostRange({
      min: cost.toFixed(2),
      max: (cost * 1.3).toFixed(2),
      mode: mode
    });
  };

  return (
    <div className="fare-estimator">
      <h2>Fare Estimator</h2>
      <p>Enter the distance of your journey and select a travel mode to see an estimated cost range.</p>

      <div className="form-group">
        <label htmlFor="distance">Distance (km):</label>
        <input
          type="number"
          id="distance"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
          placeholder="e.g., 5.2"
          min="0"
          step="0.1"
        />
      </div>

      <div className="form-group">
        <label htmlFor="mode">Travel Mode:</label>
        <select id="mode" value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="bus">Bus</option>
          <option value="rail">Rail</option>
          <option value="cycling">Cycling</option>
          <option value="walking">Walking</option>
        </select>
      </div>

      <button onClick={calculateFare} className="calculate-btn">Estimate Fare</button>

      {costRange && (
        <div className="result">
          <h3>Estimated Cost Range for {costRange.mode}</h3>
          <p>£{costRange.min} – £{costRange.max}</p>
          <p className="note">*This is an estimate. Actual fares may vary. For accurate fair please UK GOV approved sites</p>
        </div>
      )}
    </div>
  );
}

export default FareEstimator;