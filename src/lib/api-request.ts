import axios from "axios";

export const apiRequest = axios.create({
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});
