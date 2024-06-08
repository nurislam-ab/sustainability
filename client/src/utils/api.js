// src/utils/api.js

import axios from "axios";

export const fetchComponentData = async (productId) => {
  try {
    const response = await axios.get(
      `http://localhost:3001/api/products/${productId}/components`
    );
    return response.data;
  } catch (error) {
    console.error("Failed to fetch components", error);
    throw error;
  }
};

export const fetchMaterialData = async () => {
  try {
    const response = await axios.get("http://localhost:3001/api/materials");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch materials", error);
    throw error;
  }
};

export const fetchProductData = async () => {
  try {
    const response = await axios.get("http://localhost:3001/api/products");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch products", error);
    throw error;
  }
};

// const API_BASE_URL = process.env.REACT_APP_API_URL;

// export const api = async (method, path, data = null) => {
//   try {
//     const response = await axios({
//       method,
//       url: `${API_BASE_URL}${path}`,
//       data,
//       headers: data ? { "Content-Type": "multipart/form-data" } : {},
//     });
//     return response.data;
//   } catch (error) {
//     throw error.response.data;
//   }
// };

export const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL, // Add your API base URL here
  headers: {
    "Content-Type": "application/json",
  },
});
