import { useState } from "react";
import InfoBox from "./InfoBox.JSX";
import SearchBox from "./SearchBox";

export default function WeatherApp(){
    const[weatherInfo,setWeatherInfo ] = useState({
        city : "Dehradun ",
        feelsLike : 24.84,
        temp : 25.05,
        tempMin :25.05,
        tempMax : 25.05,
        humidity : 47,
        weather : "haze",
    });

    let updateInfo = (newInfo) =>{
        setWeatherInfo(newInfo);
    }

    return (
        <div style={{textAlign :"center"}}>
            <h1>WEATHER  APP BY <b>STANZIN</b> </h1>
            <SearchBox updateInfo= {updateInfo}/>
            <InfoBox info = {weatherInfo}/>
        </div>
    );
}