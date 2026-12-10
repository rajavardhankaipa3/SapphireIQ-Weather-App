import { useState } from "react";
import { TextField, Button } from "@mui/material";
function SearchBox()
{
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  async function getWeather()
  {
    setLoading(true);
    setError("");
    try
    {
      const response = await fetch(
        API_URL + "?q=" + encodeURIComponent(city.trim())
        + "&appid=" + API_KEY + "&units=metric"
      );
      const data = await response.json();
      if (response.status === 404)
      {
        setError("City not found");
        return;
      }
      if (response.status === 401)
      {
        setError("Invalid API key");
        return;
      }
      if (!response.ok)
      {
        setError(data.message || "Unable to get weather data");
        return;
      }
      const weatherInfo = {
        city: data.name,
        temp: data.main.temp,
        tempMin: data.main.temp_min,
        tempMax: data.main.temp_max,
        humidity: data.main.humidity,
        feelsLike: data.main.feels_like,
        description: data.weather[0].description,
        windSpeed: data.wind.speed,
        country: data.sys.country
      };
    console.log(weatherInfo);
  }
  catch (error)
  {
    console.error("API Error:", error);
    setError("Unable to connect to weather API");
  }
  finally
  {
    setLoading(false);
  }
}

function handleChange(event)
{
  setCity(event.target.value);
  setError(""); 
}
function handleSubmit(event)
{
  event.preventDefault();
  if (city.trim() === "")
  {
    setError("Please enter a city name");
    return;
  }

  if (city.trim().length < 2)
  {
    setError("Enter at least 2 characters");
    return;
  }

  setError("");
  getWeather();
}
return(
  <div>
    <h2>Search Weather</h2>
    <TextField
      label="Enter city name"
      variant="outlined"
      value={city}
      onChange={handleChange}
      error={error !== ""}
      helperText={error}
      disabled={loading}
    />
    <Button
      variant="contained"
      type="button"
      onClick={handleSubmit}
      disabled={loading}
      >
        {loading ? "Loading..." : "Search"}
      </Button>
      <p>Selected city: {city}</p>
  </div>
  );
}
export default SearchBox;