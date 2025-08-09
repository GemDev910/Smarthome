import React, { useState, useEffect } from 'react';
import '../App.css';

const TemperatureMonitor = () => {
  const [temperatureData, setTemperatureData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const apiUrl = 'https://jasen.pythonanywhere.com/temperature';

    const fetchData = async () => {
      try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        setTemperatureData(data);
      } catch (error) {
        console.error("Error fetching temperature data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="card">Loading...</div>;
  }

  if (!temperatureData) {
    return <div className="card">Gagal memuat data suhu.</div>;
  }

  const { temperature, unit, timestamp } = temperatureData;
  const status = temperature > 30 ? 'Hot' : 'Cool';

  return (
    <div className="content-page">
      <h1>Temperature Monitor</h1>
      <p>Real-time temperature data from your sensors</p>
      <div className="card-wide">
        <h2 className={`temperature ${status.toLowerCase()}`}>{temperature}°{unit}</h2>
        <p className={`status ${status.toLowerCase()}`}>{status}</p>
        <p className="timestamp">
          Last updated: {new Date(timestamp).toLocaleString()}
        </p>
        <button onClick={() => window.location.reload()}>Refresh Data</button>
      </div>
    </div>
  );
};

export default TemperatureMonitor;