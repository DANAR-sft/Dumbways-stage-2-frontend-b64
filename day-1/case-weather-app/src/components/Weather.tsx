import { useEffect, useState, useRef } from "react";
import "./Weather.css";
import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import humidity_icon from "../assets/humidity.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";

const Weather = () => {
  type WeatherData = {
    humidity: number;
    windSpeed: number;
    temperature: number;
    location: string;
    icon: string;
  } | null;

  const [inputState, setInputState] = useState<string>("");
  const [weatherData, setWeatherData] = useState<WeatherData>(null);
  const [error, setError] = useState<Boolean | null>(true);
  const [loading, setLoading] = useState<Boolean>(false);

  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  };

  const timerRef = useRef<number | null>(null);

  const search = async (city: String) => {
    if (!city.trim()) {
      setError(true);
      setLoading(false);
      setWeatherData(null);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    setError(false);
    setLoading(true);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(async () => {
      try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
          import.meta.env.VITE_APP_ID
        }`;
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        const iconKey = data?.weather?.[0]?.icon as keyof typeof allIcons;
        const icon = allIcons[iconKey] || clear_icon;
        setWeatherData({
          humidity: data.main.humidity,
          windSpeed: data.wind.speed,
          temperature: Math.floor(data.main.temp),
          location: data.name,
          icon: icon,
        });
      } catch (error) {
        alert("Error fetching weather data");
      } finally {
        timerRef.current = null;
        setLoading(false);
      }
    }, 2000);
  };

  useEffect(() => {
    search("");
  }, []);

  return (
    <div className="weather">
      {error && (
        <div
          style={{
            display: error ? "block" : "none",
            color: "red",
            background: "black",
            width: "300px",
            textAlign: "center",
            borderRadius: "10px",
            padding: "10px",
            marginBottom: "15px",
            position: "fixed",
            top: "25%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <p>Please enter a city name</p>
        </div>
      )}
      {loading && (
        <div
          style={{
            display: loading ? "block" : "none",
            color: "red",
            background: "black",
            width: "100px",
            textAlign: "center",
            borderRadius: "10px",
            padding: "10px",
            marginBottom: "15px",
            position: "fixed",
            top: "25%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <p>Loading...</p>
        </div>
      )}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter city name..."
          onChange={(e) => {
            setInputState(e.target.value);
            search(e.target.value);
          }}
        />
        <img
          src={search_icon}
          alt="search icon"
          onClick={() => search(inputState)}
        />
      </div>
      <img src={weatherData?.icon} alt="clear icon" className="weather-icon" />
      <p className="temperature">{weatherData?.temperature}℃</p>
      <p className="location">{weatherData?.location}</p>
      <div className="weather-data">
        <div className="col">
          <img src={humidity_icon} alt="humidity icon" />
          <div>
            <p>{weatherData?.humidity} %</p>
            <span>Humidity</span>
          </div>
        </div>
        <div className="col">
          <img src={wind_icon} alt="wind icon" />
          <div>
            <p>{weatherData?.windSpeed} Km/h</p>
            <span>Wind Speed</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;
