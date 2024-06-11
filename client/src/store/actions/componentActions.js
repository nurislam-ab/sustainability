import { api } from '../../utils/api';
import {
  FETCH_COMPONENTS,
  FETCH_COMPONENTS_SUCCESS,
  FETCH_COMPONENTS_FAILURE,
  CREATE_COMPONENT,
  CREATE_COMPONENT_SUCCESS,
  CREATE_COMPONENT_FAILURE,
  UPDATE_COMPONENT,
  UPDATE_COMPONENT_SUCCESS,
  UPDATE_COMPONENT_FAILURE,
  DELETE_COMPONENT,
  DELETE_COMPONENT_SUCCESS,
  DELETE_COMPONENT_FAILURE,
  GET_CHILDREN,
  GET_CHILDREN_SUCCESS,
  GET_CHILDREN_FAILURE,
} from '../actionTypes';

export const fetchComponents = () => async (dispatch) => {
  dispatch({ type: FETCH_COMPONENTS });
  try {
    const response = await api.get('/components');
    dispatch({ type: FETCH_COMPONENTS_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: FETCH_COMPONENTS_FAILURE, error });
  }
};

export const createComponent = (component) => async (dispatch) => {
  dispatch({ type: CREATE_COMPONENT });
  try {
    const response = await api.post('/components', component);
    dispatch({ type: CREATE_COMPONENT_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: CREATE_COMPONENT_FAILURE, error });
  }
};

export const updateComponent = (id, component) => async (dispatch) => {
  dispatch({ type: UPDATE_COMPONENT });
  try {
    const response = await api.put(`/components/${id}`, component);
    dispatch({ type: UPDATE_COMPONENT_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: UPDATE_COMPONENT_FAILURE, error });
  }
};

export const deleteComponent = (id) => async (dispatch) => {
  dispatch({ type: DELETE_COMPONENT });
  try {
    await api.delete(`/components/${id}`);
    dispatch({ type: DELETE_COMPONENT_SUCCESS, payload: id });
  } catch (error) {
    dispatch({ type: DELETE_COMPONENT_FAILURE, error });
  }
};

export const getChildren = (parentId) => async (dispatch) => {
  dispatch({ type: GET_CHILDREN });
  try {
    const response = await api.get(`/components/children/${parentId}`);
    dispatch({ type: GET_CHILDREN_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: GET_CHILDREN_FAILURE, error });
  }
};
