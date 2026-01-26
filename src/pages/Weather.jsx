import { useState } from "react";
import axios from "axios";

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await axios.get(
        `https://wttr.in/${city}?format=j1`
      );

      setWeather(res.data);
    } catch (err) {
      setError("Unable to fetch weather data");
    }

    setLoading(false);
  };

  return (
    <div className="page">
      <h2>🌦 Live Weather Information</h2>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Get Weather</button>

      {loading && <p className="loading">Loading...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div className="result">
          <h3>{city.toUpperCase()}</h3>
          <p>🌡 Temperature: {weather.current_condition[0].temp_C} °C</p>
          <p>
            ☁ Condition:{" "}
            {weather.current_condition[0].weatherDesc[0].value}
          </p>
          <p>💧 Humidity: {weather.current_condition[0].humidity}%</p>
          <p>🌬 Wind: {weather.current_condition[0].windspeedKmph} km/h</p>
        </div>
      )}
    </div>
  );
}
