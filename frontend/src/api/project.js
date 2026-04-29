import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const assignTuteur = async (data) => {
  try {
    const res = await axios.post(`${API_URL}/admin/assign-tuteur`, data);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Error" };
  }
};