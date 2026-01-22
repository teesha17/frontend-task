import axios from "axios";

const API_URL = "http://localhost:5000/api/profile";

// Helper to get auth header
const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

// Get user profile
export const getProfile = async () => {
  const res = await axios.get(API_URL, authHeader());
  return res.data;
};

// Update user profile
export const updateProfile = async (profileData) => {
  const res = await axios.put(API_URL, profileData, authHeader());
  return res.data;
};
