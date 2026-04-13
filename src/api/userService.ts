import axios from "axios";
import type { User } from "../types";

const API_URL = "https://jsonplaceholder.typicode.com/users";

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const userService = {
  async getUsers() {
    await delay(600)
    const { data } = await axios.get<User[]>(API_URL);
    return data.reverse();
  },
};
