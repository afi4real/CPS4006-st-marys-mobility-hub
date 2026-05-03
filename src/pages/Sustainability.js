import React, { useState } from 'react';
import './Sustainability.css';

function Sustainability() {
  const [distance, setDistance] = useState('');
  const [result, setResult] = useState(null);

  const calculateCO2 = () => {
    const d = parseFloat(distance);

    if (!d || d <= 0) {
      alert("Enter valid distance");
      return;
    }

    // simple CO2 values (grams per km)
    const bus = d * 80;
    const rail = d * 35;
    const cycling = 0;
    const walking = 0;

    setResult({
      bus,
      rail,
      cycling,
      walking
    });
  };

  return (
    <div className="sustain">
      <h2>Carbon Footprint Calculator</h2>

      <p>Enter distance to see CO₂ emissions for each travel mode.</p>

      <input
        type="number"
        placeholder="Distance (km)"
        value={distance}
        onChange={(e) => setDistance(e.target.value)}
      />

      <button onClick={calculateCO2}>Calculate</button>

      {result && (
        <div className="result-box">
          <h3>CO₂ Emissions</h3>

          <p>Bus: {result.bus} g</p>
          <p>Rail: {result.rail} g</p>
          <p>Cycling: {result.cycling} g</p>
          <p>Walking: {result.walking} g</p>

          <p className="note">
            Walking and cycling produce no direct emissions.
          </p>
        </div>
      )}
    </div>
  );
}

export default Sustainability;