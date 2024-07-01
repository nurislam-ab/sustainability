import { api } from "../../utils/api";

import {
  FETCH_PRODUCT_COMPONENTS_REQUEST,
  FETCH_PRODUCT_COMPONENTS_SUCCESS,
  FETCH_PRODUCT_COMPONENTS_FAILURE,
  SAVE_COMPONENTS_REQUEST,
  SAVE_COMPONENTS_SUCCESS,
  SAVE_COMPONENTS_FAILURE,
} from "../actionTypes";

export const fetchProductComponents = (productId) => async (dispatch) => {
  dispatch({ type: FETCH_PRODUCT_COMPONENTS_REQUEST });
  try {
    const response = await api.get(`/products/${productId}/components`);
    dispatch({
      type: FETCH_PRODUCT_COMPONENTS_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    dispatch({ type: FETCH_PRODUCT_COMPONENTS_FAILURE, error });
  }
};

export const saveProductComponents =
  (productId, components) => async (dispatch) => {
    dispatch({ type: SAVE_COMPONENTS_REQUEST });
    try {
      const response = await api.put(`/products/${productId}/components`, {
        components,
      });
      dispatch({ type: SAVE_COMPONENTS_SUCCESS, payload: response.data });
    } catch (error) {
      dispatch({ type: SAVE_COMPONENTS_FAILURE, error });
    }
  };
