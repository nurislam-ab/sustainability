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

export const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL, // Add your API base URL here
  headers: {
    "Content-Type": "application/json",
  },
});
