import React, { useState } from 'react';
import './CompareJourneys.css';

function CompareJourneys() {
  const [distance, setDistance] = useState('');
  const [result, setResult] = useState(null);

  const calculate = () => {
    const dist = parseFloat(distance);

    //validation for math results
    if (!dist || dist <= 0) {
      alert("Please enter a valid distance");
      return;
    }

    //cost calculations
    const busCost = 1.5 + dist * 0.25;
    const railCost = 2 + dist * 0.2;
    const cycleCost = 0;
    const walkCost = 0;

    //time calculations
    const busTime = dist * 5;
    const railTime = dist * 3;
    const cycleTime = dist * 6;
    const walkTime = dist * 12;

    //deciding best journey option based on distance
    let best = "Bus";

    //setting for 2km or less than 2km walking is the best option
    if (dist <= 2) {
      best = "Walking";
    }
    //setting for more than 2km and less than 6km or 6km cycling is the best option
    else if (dist > 2 && dist <= 6) {
      best = "Cycling";
    }
    //setting for more than 6km or less than 15km or 15km bus is the best option
    else if (dist > 6 && dist <= 15) {
      best = "Bus";
    }
    //setting for more than 15km rail is the best option
    else {
      best = "Rail";
    }

    setResult({
      busCost,
      railCost,
      cycleCost,
      walkCost,
      busTime,
      railTime,
      cycleTime,
      walkTime,
      best
    });
  };

  return (
    <div className="compare-container">
      <h2>Journey Comparison Tool</h2>

      <div className="input-section">
        <input
          type="number"
          placeholder="Enter distance (km)"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
        />

        <button onClick={calculate}>
          Compare
        </button>
      </div>

      {result && (
        <div className="result-box">
          <h3>Results</h3>
          <p>Bus → £{result.busCost.toFixed(2)} | {result.busTime} min</p>
          <p>Rail → £{result.railCost.toFixed(2)} | {result.railTime} min</p>
          <p>Cycling → £{result.cycleCost.toFixed(2)} | {result.cycleTime} min</p>
          <p>Walking → £{result.walkCost.toFixed(2)} | {result.walkTime} min</p>
          <h3>Best Option</h3>
          <p>{result.best}</p>

          <p className="recommendation">
            {/*recommendation for best option*/}
            Recommendation: {
              result.best === "Cycling"
                ? "Best for short eco-friendly trips"
                : result.best === "Walking"
                ? "Best for very short distances"
                : result.best === "Rail"
                ? "Best for long and fast travel"
                : "Most affordable option for general travel"
            }
          </p>
        </div>
      )}
    </div>
  );
}

export default CompareJourneys;