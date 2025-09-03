const API_KEY = "7a50c7b5612eee8db57e5ce6e0b23c11";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const cache = {};

export async function getWeather(city) {
  const now = Date.now();
  const cached = cache[city.toLowerCase()];

  if (cached && now - cached.timestamp < 600000) {
    return cached.data;
  }

  const response = await fetch(
    `${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}&lang=ua`
  );
  if (!response.ok) throw new Error("Місто не знайдено!");

  const data = await response.json();
  cache[city.toLowerCase()] = { data, timestamp: now };
  return data;
}