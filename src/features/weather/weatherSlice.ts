import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { WeatherResponse } from "./types";
import { fetchWeatherApi } from "./weatherApi";

interface WeatherState {
  byUserId: Record<
    string,
    { data?: WeatherResponse; loading: boolean; error?: string }
  >;
}

const initialState: WeatherState = { byUserId: {} };

export const fetchWeather = createAsyncThunk<
  { userId: string; data: WeatherResponse },
  { userId: string; lat: string; lon: string }
>("weather/fetchWeather", async ({ userId, lat, lon }) => {
  const data = await fetchWeatherApi(lat, lon);
  return { userId, data };
});

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state, action) => {
        state.byUserId[action.meta.arg.userId] = { loading: true };
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.byUserId[action.payload.userId] = {
          loading: false,
          data: action.payload.data,
        };
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.byUserId[action.meta.arg.userId] = {
          loading: false,
          error: "Failed to load weather",
        };
      });
  },
});

export default weatherSlice.reducer;
