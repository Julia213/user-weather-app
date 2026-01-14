import { WiThermometer } from "react-icons/wi";
import type { User } from "../features/users/types";
import type { WeatherResponse } from "../features/weather/types";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";
import { weatherCodeLabel } from "../utils/weatherCodeMap";
import WeatherBadge from "./WeatherBadge";

interface Props {
  user: User;
  weather?: {
    loading: boolean;
    error?: string;
    data?: WeatherResponse;
  };
}

const UserDetailsCard = ({ user, weather }: Props) => {
  const forecast = weather?.data?.daily;

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16 }}>
      {/* User Info */}
      <div
        style={{
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <img
          src={user.picture.large}
          alt={`${user.name.first} ${user.name.last}`}
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
        <div>
          <h2 style={{ margin: 0 }}>
            {user.name.first} {user.name.last}
          </h2>
          <p style={{ margin: "4px 0" }}>
            {user.gender} • {user.email}
          </p>
          <p style={{ margin: "4px 0" }}>
            {user.location.city}, {user.location.country}
          </p>
        </div>
      </div>

      {/* Current Weather */}
      <h3 style={{ marginTop: 24 }}>Current Weather</h3>
      {weather?.loading && <Loader text="Loading weather..." />}
      {weather?.error && <ErrorMessage message={weather.error} />}
      {weather?.data?.current_weather && (
        <p style={{ margin: "8px 0" }}>
          <WiThermometer size={20} style={{ verticalAlign: "middle" }} />{" "}
          {weather.data.current_weather.temperature}°C | min{" "}
          {forecast?.temperature_2m_min[0]}°C | max{" "}
          {forecast?.temperature_2m_max[0]}°C —{" "}
          {weatherCodeLabel(weather.data.current_weather.weathercode)}
        </p>
      )}

      {/* 7-Day Forecast */}
      <h3 style={{ marginTop: 24 }}>7-Day Forecast</h3>
      {forecast && (
        <div
          className="forecast-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: 12,
          }}
        >
          {forecast.time.slice(1).map((date, idx) => (
            <div
              key={date}
              style={{
                border: "1px solid #ddd",
                borderRadius: 8,
                padding: 12,
                backgroundColor: "#fafafa",
              }}
            >
              <p style={{ fontWeight: 600 }}>{date}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <WeatherBadge code={forecast.weathercode[idx + 1]} size={24} />
                <span>{weatherCodeLabel(forecast.weathercode[idx + 1])}</span>
              </div>
              <p style={{ margin: "4px 0" }}>
                High: {forecast.temperature_2m_max[idx + 1]}°C
              </p>
              <p style={{ margin: "4px 0" }}>
                Low: {forecast.temperature_2m_min[idx + 1]}°C
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDetailsCard;
