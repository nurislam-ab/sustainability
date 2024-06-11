import { api } from '../../utils/api';
import {
  IMPORT_PRODUCTS,
  IMPORT_PRODUCTS_SUCCESS,
  IMPORT_PRODUCTS_FAILURE,
} from '../actionTypes';

export const importProducts = (file) => async (dispatch) => {
  dispatch({ type: IMPORT_PRODUCTS });
  try {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    dispatch({ type: IMPORT_PRODUCTS_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: IMPORT_PRODUCTS_FAILURE, error });
  }
};
