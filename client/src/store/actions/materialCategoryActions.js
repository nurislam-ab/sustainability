import { api } from "../../utils/api";
import {
  FETCH_MATERIAL_CATEGORIES,
  FETCH_MATERIAL_CATEGORIES_SUCCESS,
  FETCH_MATERIAL_CATEGORIES_FAILURE,
  CREATE_MATERIAL_CATEGORY,
  CREATE_MATERIAL_CATEGORY_SUCCESS,
  CREATE_MATERIAL_CATEGORY_FAILURE,
  UPDATE_MATERIAL_CATEGORY,
  UPDATE_MATERIAL_CATEGORY_SUCCESS,
  UPDATE_MATERIAL_CATEGORY_FAILURE,
  DELETE_MATERIAL_CATEGORY,
  DELETE_MATERIAL_CATEGORY_SUCCESS,
  DELETE_MATERIAL_CATEGORY_FAILURE,
  FETCH_MATERIAL_CATEGORY,
  FETCH_MATERIAL_CATEGORY_SUCCESS,
  FETCH_MATERIAL_CATEGORY_FAILURE,
} from "../actionTypes";

export const fetchMaterialCategories = () => async (dispatch) => {
  dispatch({ type: FETCH_MATERIAL_CATEGORIES });
  try {
    const response = await api.get("/material-categories");
    dispatch({
      type: FETCH_MATERIAL_CATEGORIES_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    dispatch({ type: FETCH_MATERIAL_CATEGORIES_FAILURE, error });
  }
};

export const fetchMaterialCategory = (id) => async (dispatch) => {
  dispatch({ type: FETCH_MATERIAL_CATEGORY });
  try {
    const response = await api.get(`/material-categories/${id}`);
    dispatch({ type: FETCH_MATERIAL_CATEGORY_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: FETCH_MATERIAL_CATEGORY_FAILURE, error: error.message });
  }
};

export const createMaterialCategory = (category) => async (dispatch) => {
  dispatch({ type: CREATE_MATERIAL_CATEGORY });
  try {
    const response = await api.post("/material-categories", category);
    dispatch({
      type: CREATE_MATERIAL_CATEGORY_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    dispatch({ type: CREATE_MATERIAL_CATEGORY_FAILURE, error });
  }
};

export const updateMaterialCategory = (id, category) => async (dispatch) => {
  dispatch({ type: UPDATE_MATERIAL_CATEGORY });
  try {
    const response = await api.put(`/material-categories/${id}`, category);
    dispatch({
      type: UPDATE_MATERIAL_CATEGORY_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    dispatch({ type: UPDATE_MATERIAL_CATEGORY_FAILURE, error });
  }
};

export const deleteMaterialCategory = (id) => async (dispatch) => {
  dispatch({ type: DELETE_MATERIAL_CATEGORY });
  try {
    await api.delete(`/material-categories/${id}`);
    dispatch({ type: DELETE_MATERIAL_CATEGORY_SUCCESS, payload: id });
  } catch (error) {
    dispatch({ type: DELETE_MATERIAL_CATEGORY_FAILURE, error });
  }
};

export const deleteCategoriesBulk = (ids) => async (dispatch) => {
  console.log("ids", ids);
  dispatch({ type: DELETE_MATERIAL_CATEGORY });
  try {
    await api.post("/material-categories/bulk-delete", { ids });
    dispatch({ type: DELETE_MATERIAL_CATEGORY_SUCCESS, payload: ids });
    dispatch(fetchMaterialCategories());
  } catch (error) {
    dispatch({ type: DELETE_MATERIAL_CATEGORY_FAILURE, error });
  }
};
