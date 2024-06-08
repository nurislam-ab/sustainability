import { api } from '../../utils/api';
import {
  FETCH_MATERIALS,
  FETCH_MATERIALS_SUCCESS,
  FETCH_MATERIALS_FAILURE,
  CREATE_MATERIAL,
  CREATE_MATERIAL_SUCCESS,
  CREATE_MATERIAL_FAILURE,
  UPDATE_MATERIAL,
  UPDATE_MATERIAL_SUCCESS,
  UPDATE_MATERIAL_FAILURE,
  DELETE_MATERIAL,
  DELETE_MATERIAL_SUCCESS,
  DELETE_MATERIAL_FAILURE,
} from '../actionTypes';

export const fetchMaterials = () => async (dispatch) => {
  dispatch({ type: FETCH_MATERIALS });
  try {
    const response = await api.get('/materials');
    dispatch({ type: FETCH_MATERIALS_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: FETCH_MATERIALS_FAILURE, error });
  }
};

export const createMaterial = (material) => async (dispatch) => {
  dispatch({ type: CREATE_MATERIAL });
  try {
    const response = await api.post('/materials', material);
    dispatch({ type: CREATE_MATERIAL_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: CREATE_MATERIAL_FAILURE, error });
  }
};

export const updateMaterial = (id, material) => async (dispatch) => {
  dispatch({ type: UPDATE_MATERIAL });
  try {
    const response = await api.put(`/materials/${id}`, material);
    dispatch({ type: UPDATE_MATERIAL_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: UPDATE_MATERIAL_FAILURE, error });
  }
};

export const deleteMaterial = (id) => async (dispatch) => {
  dispatch({ type: DELETE_MATERIAL });
  try {
    await api.delete(`/materials/${id}`);
    dispatch({ type: DELETE_MATERIAL_SUCCESS, payload: id });
  } catch (error) {
    dispatch({ type: DELETE_MATERIAL_FAILURE, error });
  }
};
