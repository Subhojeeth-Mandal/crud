import { useState } from "react";

let Weather = () => {
  let [search, setSearch] = useState("");
  let [weather, setWeather] = useState({});
  let [error, setError] = useState(false);

  let api = {
    key: "7747b2637984598b1768c05378236f93",
    base: "https://api.openweathermap.org/data/2.5/weather",
  };

  function getWeather() {
    fetch(`${api.base}?q=${search}&appid=${api.key}&units=metric`)
      .then((res) => res.json())
      .then((data) => {
        if (data.cod === "404") setError(true);
        else setError(false);

        setWeather(data);
        setSearch("");
      });
  }

  return (
    <div className="weather-app">
      <div className="weather-wrapper">
        <h1 className="app-title">Weather Forecast</h1>

        <input
          type="text"
          placeholder="Search city..."
          value={search}
          className="search-box"
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && getWeather()}
        />

        {error && <p className="error-msg">City Not Found</p>}

        {weather.main && (
          <div className="weather-card">
            <div className="top-section">
              <h2>
                {weather.name}, {weather.sys.country}
              </h2>

              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather-icon"
              />
            </div>

            <div className="temperature">
              {Math.round(weather.main.temp)}°C
            </div>

            <p className="description">
              {weather.weather[0].description}
            </p>

            <div className="details">
              <div className="detail-card">
                <span>Feels Like</span>
                <p>{weather.main.feels_like}°C</p>
              </div>

              <div className="detail-card">
                <span>Humidity</span>
                <p>{weather.main.humidity}%</p>
              </div>

              <div className="detail-card">
                <span>Pressure</span>
                <p>{weather.main.pressure} hPa</p>
              </div>

              <div className="detail-card">
                <span>Wind</span>
                <p>{weather.wind.speed} m/s</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
