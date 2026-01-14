import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchWeather } from "../features/weather/weatherSlice";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import UserDetailsCard from "../components/UserDetailsCard";
import BackButton from "../components/BackButton";

const UserDetailPage = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) =>
    state.users.data.find((u) => u.login.uuid === id)
  );

  const weather = useAppSelector((state) =>
    id ? state.weather.byUserId[id] : undefined
  );

  useEffect(() => {
    if (user && !weather) {
      dispatch(
        fetchWeather({
          userId: user.login.uuid,
          lat: user.location.coordinates.latitude,
          lon: user.location.coordinates.longitude,
        })
      );
    }
  }, [dispatch, user, weather]);

  if (!user) return <ErrorMessage message="User not found" />;

  return (
    <div
      style={{
        textAlign: "left",
        maxWidth: 960,
        margin: "0 auto",
        padding: "2rem",
      }}
    >
      <BackButton />

      <UserDetailsCard user={user} weather={weather} />

      {weather?.loading && <Loader text="Loading forecast..." />}
      {weather?.error && <ErrorMessage message={weather.error} />}
    </div>
  );
};

export default UserDetailPage;
