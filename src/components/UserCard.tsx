import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { WiThermometer } from "react-icons/wi";
import type { User } from "../features/users/types";
import { fetchWeather } from "../features/weather/weatherSlice";
import { useAppDispatch, useAppSelector } from "../app/hooks";

interface Props {
  user: User;
}

const UserCard = ({ user }: Props) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const weather = useAppSelector(
    (state) => state.weather.byUserId[user.login.uuid]
  );

  useEffect(() => {
    if (!weather) {
      dispatch(
        fetchWeather({
          userId: user.login.uuid,
          lat: user.location.coordinates.latitude,
          lon: user.location.coordinates.longitude,
        })
      );
    }
  }, [dispatch, user, weather]);

  return (
    <div
      onClick={() => navigate(`/user/${user.login.uuid}`)}
      style={{
        border: "1px solid #ddd",
        borderRadius: 12,
        padding: 16,
        backgroundColor: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        cursor: "pointer",
        transition: "transform 0.2s ease",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "scale(1.02)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
      }}
    >
      <img
        src={user.picture.medium}
        alt={`${user.name.first} ${user.name.last}`}
        style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          objectFit: "cover",
          marginBottom: 12,
        }}
      />
      <h3 style={{ margin: "0 0 4px" }}>
        {user.name.first} {user.name.last}
      </h3>

      {weather?.loading && (
        <p style={{ fontSize: "0.9em", color: "#888" }}>Loading weather...</p>
      )}

      {weather?.data && (
        <p style={{ margin: "4px 0", fontSize: "0.9em", color: "#555" }}>
          <WiThermometer size={20} style={{ verticalAlign: "middle" }} />{" "}
          {weather.data.current_weather?.temperature}°C | min{" "}
          {weather.data.daily.temperature_2m_min[0]}°C | max{" "}
          {weather.data.daily.temperature_2m_max[0]}°C
        </p>
      )}
    </div>
  );
};

export default UserCard;
