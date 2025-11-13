import axios from "axios";

// --- IMPORTANT ---
// If you’re running backend on localhost:5000, update the baseURL below.
const API = axios.create({
  baseURL: "http://localhost:5000/api", // <-- this fixes your 404 issue
});

// Registration
export const registerUser = async (userData) => {
  return await API.post("/auth/register", userData);
};

// Login
export const loginUser = async (userData) => {
  return await API.post("/auth/login", userData);
};

