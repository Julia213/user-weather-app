import axios from "axios";
import type { WeatherResponse } from "./types";

export const fetchWeatherApi = async (
  lat: string,
  lon: string
): Promise<WeatherResponse> => {
  const response = await axios.get("https://api.open-meteo.com/v1/forecast", {
    params: {
      latitude: lat,
      longitude: lon,
      current_weather: true,
      daily: "temperature_2m_max,temperature_2m_min,weathercode",
      timezone: "auto",
    },
  });
  return response.data;
};
