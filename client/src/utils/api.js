// src/utils/api.js

import axios from "axios";

export const fetchComponentData = async (productId) => {
  try {
    const response = await api.get(`/products/${productId}/components`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch components", error);
    throw error;
  }
};

export const fetchMaterialData = async () => {
  try {
    const response = await api.get("/materials");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch materials", error);
    throw error;
  }
};

export const fetchProductData = async () => {
  try {
    const response = await api.get("/products");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch products", error);
    throw error;
  }
};

export const fetchProductCategories = async () => {
  try {
    const response = await api.get("/product-categories");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch product categories", error);
    throw error;
  }
}

export const fetchSimulations = async () => {
  try {
    const response = await api.get("/simulations");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch simulations", error);
    throw error;
  }
}

export const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL, // Add your API base URL here
  headers: {
    "Content-Type": "application/json",
  },
});
