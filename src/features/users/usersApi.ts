import axios from "axios";
import type { User } from "./types";

export const fetchUsersApi = async (): Promise<User[]> => {
  const response = await axios.get("https://randomuser.me/api/?results=10");
  return response.data.results;
};
