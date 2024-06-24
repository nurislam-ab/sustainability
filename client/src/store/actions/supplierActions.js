// actions/supplierActions.js

import { api } from "../../utils/api";

import {
  FETCH_SUPPLIERS,
  FETCH_SUPPLIERS_SUCCESS,
  FETCH_SUPPLIERS_FAILURE,
  CREATE_SUPPLIER_SUCCESS,
  UPDATE_SUPPLIER_SUCCESS,
  DELETE_SUPPLIER_SUCCESS,
} from "../actionTypes";

const apiUrl = process.env.REACT_APP_API_URL;

export const fetchSuppliers = () => async (dispatch) => {
  dispatch({ type: FETCH_SUPPLIERS });
  try {
    const response = await api.get(`${apiUrl}/suppliers`);
    dispatch({ type: FETCH_SUPPLIERS_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: FETCH_SUPPLIERS_FAILURE, error: error.message });
  }
};

export const createSupplier = (supplier) => async (dispatch) => {
  try {
    const response = await api.post(`${apiUrl}/suppliers`, supplier);
    dispatch({ type: CREATE_SUPPLIER_SUCCESS, payload: response.data });
  } catch (error) {
    console.error("Failed to create supplier", error);
  }
};

export const updateSupplier = (id, supplier) => async (dispatch) => {
  try {
    const response = await api.put(`${apiUrl}/suppliers/${id}`, supplier);
    dispatch({ type: UPDATE_SUPPLIER_SUCCESS, payload: response.data });
  } catch (error) {
    console.error("Failed to update supplier", error);
  }
};

export const deleteSupplier = (id) => async (dispatch) => {
  try {
    await api.delete(`${apiUrl}/suppliers/${id}`);
    dispatch({ type: DELETE_SUPPLIER_SUCCESS, payload: id });
  } catch (error) {
    console.error("Failed to delete supplier", error);
  }
};
