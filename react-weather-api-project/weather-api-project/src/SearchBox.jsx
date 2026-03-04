


import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "f8086f79b756d7ff58c6b342406a09a7";

  // Function to get weather info
  let getWeatherInfo = async () => {
    try{
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsonResponse = await response.json();

    let result = {
      city: city,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      feelsLike: jsonResponse.main.feels_like,
      weather: jsonResponse.weather[0].description,
    };

    console.log(result);
    return result;

    }catch(err){
        throw err;
        
    }
    
    
  };

  // Handle input change
  let handleChange = (event) => {
    setCity(event.target.value);
  };

  // Handle form submit
  let handleSubmit = async (event) => {
    try{
         event.preventDefault();
    console.log(city);

    let newInfo = await getWeatherInfo();
    updateInfo(newInfo);

    setCity("");

    }catch(err){
        setError(true);

    }
   
  };

  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
        {error && <p style={{color : "red "}}> 🙁 No such place exists sorry !</p>}
      </form>
    </div>
  );
}
 