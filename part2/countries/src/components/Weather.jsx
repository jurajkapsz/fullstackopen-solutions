import { useEffect, useState } from "react";
import axios from "axios";
import "./Weather.css";

const Weather = ({ coords }) => {
  const { lat, lng } = coords;
  const [weatherData, setWeatherData] = useState(null);

  useEffect(() => {
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${import.meta.env.VITE_WEATHER_API_KEY}&mode=json&units=metric`,
      )
      .then(({ data }) => {
        setWeatherData(data);
      });
  }, [lat, lng]);

  if (!weatherData) return <p>Loading weather...</p>;

  return (
    <figure className="weather">
      <figcaption>
        <h3>Weather in {weatherData.name}</h3>
      </figcaption>
      <div>
        <img
          src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
          alt=""
        />
      </div>
      <p>
        Temperature {weatherData.main.temp.toLocaleString()} ˚C,{" "}
        {weatherData.weather[0].description}, wind speed{" "}
        {weatherData.wind.speed.toLocaleString()} m/s.
      </p>
    </figure>
  );
};

export default Weather;
