import { api } from '../../utils/api';
import {
  FETCH_SIMULATIONS,
  FETCH_SIMULATIONS_SUCCESS,
  FETCH_SIMULATIONS_FAILURE,
  FETCH_SIMULATION,
  FETCH_SIMULATION_SUCCESS,
  FETCH_SIMULATION_FAILURE,
  CREATE_SIMULATION,
  CREATE_SIMULATION_SUCCESS,
  CREATE_SIMULATION_FAILURE,
  UPDATE_SIMULATION,
  UPDATE_SIMULATION_SUCCESS,
  UPDATE_SIMULATION_FAILURE,
  DELETE_SIMULATION,
  DELETE_SIMULATION_SUCCESS,
  DELETE_SIMULATION_FAILURE,
} from '../actionTypes';

export const fetchSimulations = () => async (dispatch) => {
  dispatch({ type: FETCH_SIMULATIONS });
  try {
    const response = await api.get('/simulations');
    dispatch({ type: FETCH_SIMULATIONS_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: FETCH_SIMULATIONS_FAILURE, error });
  }
};

export const fetchSimulation = (id) => async (dispatch) => {
  dispatch({ type: FETCH_SIMULATION });
  try {
    const response = await api.get(`/simulations/${id}`);
    dispatch({ type: FETCH_SIMULATION_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: FETCH_SIMULATION_FAILURE, error });
  }
}

export const createSimulation = (simulation) => async (dispatch) => {
  dispatch({ type: CREATE_SIMULATION });
  try {
    const response = await api.post('/simulations', simulation);
    dispatch({ type: CREATE_SIMULATION_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: CREATE_SIMULATION_FAILURE, error });
  }
};

export const updateSimulation = (id, simulation) => async (dispatch) => {
  dispatch({ type: UPDATE_SIMULATION });
  try {
    const response = await api.put(`/simulations/${id}`, simulation);
    dispatch({ type: UPDATE_SIMULATION_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: UPDATE_SIMULATION_FAILURE, error });
  }
};

export const deleteSimulation = (id) => async (dispatch) => {
  dispatch({ type: DELETE_SIMULATION });
  try {
    await api.delete(`/simulations/${id}`);
    dispatch({ type: DELETE_SIMULATION_SUCCESS, payload: id });
  } catch (error) {
    dispatch({ type: DELETE_SIMULATION_FAILURE, error });
  }
};
