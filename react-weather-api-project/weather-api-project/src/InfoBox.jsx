import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

import WbSunnyIcon from "@mui/icons-material/WbSunny"; // hot
import AcUnitIcon from "@mui/icons-material/AcUnit"; // cold
import ThunderstormIcon from "@mui/icons-material/Thunderstorm"; // rainy

export default function InfoBox({ info }) {
  const HOT_URL =
    "https://images.pexels.com/photos/30218467/pexels-photo-30218467.jpeg";
  const COLD_URL =
    "https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg";
  const RAIN_URL =
    "https://images.pexels.com/photos/1915182/pexels-photo-1915182.jpeg";
  const INIT_URL =
    "https://images.unsplash.com/photo-1633120851371-403ecc2d81ec?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=900";

  // 🌦️ choose image dynamically
  const imageURL =
    info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL;

  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          {/* ✅ Dynamic weather image */}
          <CardMedia sx={{ height: 140 }} image={imageURL} title="Weather Image" />

          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>

            <Typography
              variant="body2"
              component="span"
              sx={{ color: "text.secondary" }}
            >
              <p>Temperature = {info.temp}°C</p>
              <p>Humidity = {info.humidity}%</p>
              <p>Min Temp = {info.tempMin}°C</p>
              <p>Max Temp = {info.tempMax}°C</p>
              <p>
                The weather can be described as <i>{info.weather}</i> and feels
                like {info.feelsLike}°C.
              </p>

              {/* 🌤️ Weather Icons */}
              <div style={{ marginTop: "10px" }}>
                {info.humidity > 80 ? (
                  <ThunderstormIcon sx={{ fontSize: 50, color: "blue" }} />
                ) : info.temp > 15 ? (
                  <WbSunnyIcon sx={{ fontSize: 50, color: "orange" }} />
                ) : (
                  <AcUnitIcon sx={{ fontSize: 50, color: "lightblue" }} />
                )}
              </div>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
