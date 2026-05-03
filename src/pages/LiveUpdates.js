import React, { useEffect, useState } from 'react';
import './LiveUpdates.css';

function LiveUpdates() {
  const [lines, setLines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    //fetching live updates from TFL API
    fetch('https://api.tfl.gov.uk/Line/Mode/tube/Status')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to load data');
        }
        return res.json();
      })
      .then((data) => {
        setLines(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError('Could not load live updates right now.');
        setLoading(false);
      });
  }, []);

  return (
    <div className="live-updates">
      <h2>Live Tube Service Updates</h2>
      <p>This shows the current status of London Underground lines from TfL.</p>

      {loading && <p>Loading live data...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="lines-list">
          {lines.map((line) => (
            <div key={line.id} className="line-card">
              <h3>{line.name}</h3>
              {line.lineStatuses && line.lineStatuses.length > 0 && (
                <>
                  <p>
                    <strong>Status:</strong>{' '}
                    {line.lineStatuses[0].statusSeverityDescription}
                  </p>
                  {line.lineStatuses[0].reason && (
                    <p className="reason">
                      <strong>Details:</strong> {line.lineStatuses[0].reason}
                    </p>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LiveUpdates;
