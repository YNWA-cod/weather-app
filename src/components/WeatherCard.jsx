import React from "react";

export default function WeatherCard({ weather }) {
  const { name, main, weather: w, wind } = weather;
  const description = w[0].description;
  const icon = w[0].icon;

  let background = "#87ceeb";
  const desc = description.toLowerCase();
  if (desc.includes("дощ"))
    background = "linear-gradient(to top, #adb5c3ff, #3b5d8dff)";
  if (desc.includes("сніг"))
    background = "linear-gradient(to top, #f0f8ff, #cce7ff)";
  if (desc.includes("хмар"))
    background = "linear-gradient(to top, #d3d3d3, #a9a9a9)";

  return (
    <div
      style={{
        background,
        padding: "20px",
        borderRadius: "12px",
        textAlign: "center",
        color: "#333",
      }}
    >
      <h2>{name}</h2>
      <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt="" />
      <h3>{Math.round(main.temp)}°C</h3>
      <p>{description}</p>
      <p>Вологість: {main.humidity}%</p>
      <p>Вітер: {wind.speed} м/с</p>
    </div>
  );
}
