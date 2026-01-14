export interface WeatherDaily {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weathercode: number[];
}

export interface WeatherResponse {
  current_weather?: { temperature: number; weathercode: number };
  daily: WeatherDaily;
}
