import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  const inputRef = useRef(null);

  const popularCities = ['Delhi', 'Mumbai', 'Indore', 'Bangalore', 'Chennai', 'Kolkata', 'Pune', 'Hyderabad'];
  const getWeatherIcon = (condition) => {
    if (!condition) return '🌍';
    const c = condition.toLowerCase();
    if (c.includes('rain')) return '🌧️';
    if (c.includes('cloud')) return '☁️';
    if (c.includes('clear')) return '☀️';
    if (c.includes('snow')) return '❄️';
    if (c.includes('thunder')) return '⛈️';
    if (c.includes('mist') || c.includes('fog') || c.includes('haze')) return '🌫️';
    return '🌤️';
  };

  const fetchWeather = async (cityName) => {
    if (!cityName) return;

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeather(data);
      setError('');
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  useEffect(() => {
    fetchWeather('Delhi');
    inputRef.current.focus();
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      fetchWeather(city);
    }
  };

  const handleCitySelect = (e) => {
    const selectedCity = e.target.value;
    if (selectedCity) {
      setCity(selectedCity);
      fetchWeather(selectedCity);
    }
  };

  return (
    <div className="app-container">
      <h1>Weather App</h1>

      <select onChange={handleCitySelect} defaultValue="">
        <option value="" disabled>Choose a popular city</option>
        {popularCities.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <input
        ref={inputRef}
        type="text"
        placeholder="Or type a city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={() => fetchWeather(city)}>Search</button>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <div className="weather-icon">
            {getWeatherIcon(weather.weather[0].main)}
          </div>
          <h2>{weather.name}</h2>
          <p className="temp">{weather.main.temp}°C</p>
          <p className="condition">{weather.weather[0].description}</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
        </div>
      )}
    </div>
  );
}

export default App;