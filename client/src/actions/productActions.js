import { GET_PRODUCTS, ADD_PRODUCT } from "./types";
import axios from "axios";

export const getProducts = () => async (dispatch) => {
  const response = await axios.get("http://localhost:3001/api/products");
  dispatch({
    type: GET_PRODUCTS,
    payload: response.data,
  });
};

export const addProduct = (product) => async (dispatch) => {
  const response = await axios.post("/api/products", product);
  dispatch({
    type: ADD_PRODUCT,
    payload: response.data,
  });
};
