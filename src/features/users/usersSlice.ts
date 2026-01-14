import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { User } from "./types";
import { fetchUsersApi } from "./usersApi";

interface UsersState {
  data: User[];
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = { data: [], loading: false, error: null };

export const fetchUsers = createAsyncThunk<User[]>(
  "users/fetchUsers",
  async () => await fetchUsersApi()
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load users";
      });
  },
});

export default usersSlice.reducer;
