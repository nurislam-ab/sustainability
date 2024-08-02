import { api } from "../../utils/api";
import {
  FETCH_PRODUCT_CATEGORIES,
  FETCH_PRODUCT_CATEGORIES_SUCCESS,
  FETCH_PRODUCT_CATEGORIES_FAILURE,
  CREATE_PRODUCT_CATEGORY,
  CREATE_PRODUCT_CATEGORY_SUCCESS,
  CREATE_PRODUCT_CATEGORY_FAILURE,
  UPDATE_PRODUCT_CATEGORY,
  UPDATE_PRODUCT_CATEGORY_SUCCESS,
  UPDATE_PRODUCT_CATEGORY_FAILURE,
  DELETE_PRODUCT_CATEGORY,
  DELETE_PRODUCT_CATEGORY_SUCCESS,
  DELETE_PRODUCT_CATEGORY_FAILURE,
  FETCH_PRODUCT_CATEGORY,
  FETCH_PRODUCT_CATEGORY_SUCCESS,
  FETCH_PRODUCT_CATEGORY_FAILURE,
} from "../actionTypes";

export const fetchProductCategories = () => async (dispatch) => {
  dispatch({ type: FETCH_PRODUCT_CATEGORIES });
  try {
    const response = await api.get("/product-categories");
    dispatch({
      type: FETCH_PRODUCT_CATEGORIES_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    dispatch({ type: FETCH_PRODUCT_CATEGORIES_FAILURE, error });
  }
};

export const fetchProductCategory = (id) => async (dispatch) => {
  dispatch({ type: FETCH_PRODUCT_CATEGORY });
  try {
    const response = await api.get(`/product-categories/${id}`);
    dispatch({ type: FETCH_PRODUCT_CATEGORY_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: FETCH_PRODUCT_CATEGORY_FAILURE, error: error.message });
  }
};

export const createProductCategory = (category) => async (dispatch) => {
  console.log("reached creation");
  dispatch({ type: CREATE_PRODUCT_CATEGORY });
  try {
    const response = await api.post("/product-categories", category);
    dispatch({ type: CREATE_PRODUCT_CATEGORY_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: CREATE_PRODUCT_CATEGORY_FAILURE, error });
  }
};

export const updateProductCategory = (id, category) => async (dispatch) => {
  dispatch({ type: UPDATE_PRODUCT_CATEGORY });
  try {
    const response = await api.put(`/product-categories/${id}`, category);
    dispatch({ type: UPDATE_PRODUCT_CATEGORY_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: UPDATE_PRODUCT_CATEGORY_FAILURE, error });
  }
};

export const deleteProductCategory = (id) => async (dispatch) => {
  dispatch({ type: DELETE_PRODUCT_CATEGORY });
  try {
    await api.delete(`/product-categories/${id}`);
    dispatch({ type: DELETE_PRODUCT_CATEGORY_SUCCESS, payload: id });
  } catch (error) {
    dispatch({ type: DELETE_PRODUCT_CATEGORY_FAILURE, error });
  }
};

export const deleteCategoriesBulk = (ids) => async (dispatch) => {
  dispatch({ type: DELETE_PRODUCT_CATEGORY });
  try {
    await api.post("/product-categories/bulk-delete", { ids });
    dispatch({ type: DELETE_PRODUCT_CATEGORY_SUCCESS, payload: ids });
    dispatch(fetchProductCategories()); // Refresh the list
  } catch (error) {
    dispatch({ type: DELETE_PRODUCT_CATEGORY_FAILURE, error });
  }
};
