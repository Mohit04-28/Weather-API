import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox() {
  let [city, setCity] = useState(" ");

  const API_URL = "http://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "326eb2fad90c4338f6d9c435ed36060a";

  let getWeatherInfo = async () => {
    let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsoneResponse = await response.json();
    let result = {
        city: city,
        temp: jsoneResponse.main.temp,
        tempMin: jsoneResponse.main.temp_min,
        tempMax: jsoneResponse.main.temp_max,
        humidity: jsoneResponse.main.humidity,
        feelsLike: jsoneResponse.main.feels_like,
        weather: jsoneResponse.weather[0].description
    };
    console.log(result);
  };

  let handleChange = (evt) => {
    setCity(evt.target.value);
  };

  let handleSubmit = (evt) => {
    evt.preventDefault();
    console.log(city);
    setCity(" ");
    getWeatherInfo();
  };

  return (
    <div className="SearchBox">
      <h3>Search for the weather</h3>
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br></br>
        <br></br>
        <Button variant="contained" type="submit">
          SEARCH
        </Button>
      </form>
    </div>
  );
}
