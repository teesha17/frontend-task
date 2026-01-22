import axios from "axios";

const API_URL = "http://localhost:5000/api/blogs";

// Helper to get auth header
const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`
  }
});

// Fetch all blogs (public)
export const fetchBlogs = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// Fetch single blog by ID (optional if needed)
export const fetchBlogById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

// Fetch only logged-in user's blogs
export const fetchMyBlogs = async () => {
  const res = await axios.get(`${API_URL}/my`, authHeader());
  return res.data;
};

// Create blog (protected)
export const createBlog = async (blog) => {
  const res = await axios.post(API_URL, blog, authHeader());
  return res.data;
};

// Update blog (protected)
export const updateBlog = async (id, blog) => {
  const res = await axios.put(`${API_URL}/${id}`, blog, authHeader());
  return res.data;
};

// Delete blog (protected)
export const deleteBlog = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`, authHeader());
  return res.data;
};
