
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

// Get all users
export const getUsers = async () => {
  const response = await API.get("/users");
  return response.data;
};

// Register user
export const registerUser = async (userData) => {
  const response = await API.post("/users", userData);
  return response.data;
};

// Login user
export const loginUser = async (email) => {
  const response = await API.get(`/users?email=${encodeURIComponent(email)}`);
  return response.data;
};

// Get user profile
export const getUserById = async (id) => {
  const response = await API.get(`/users/${id}`);
  return response.data;
};

// Check username
export const checkUsername = async (username) => {
  const response = await API.get(
    `/users?username=${encodeURIComponent(username)}`
  );
  return response.data.length > 0;
};
