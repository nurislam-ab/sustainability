import {
  FETCH_SIMULATIONS,
  FETCH_SIMULATIONS_SUCCESS,
  FETCH_SIMULATIONS_FAILURE,
  CREATE_SIMULATION_SUCCESS,
  UPDATE_SIMULATION_SUCCESS,
  DELETE_SIMULATION_SUCCESS,
} from '../actionTypes';

const initialState = {
  simulations: [],
  loading: false,
  error: null,
};

export default function simulationReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_SIMULATIONS:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_SIMULATIONS_SUCCESS:
      return {
        ...state,
        loading: false,
        simulations: action.payload,
      };
    case FETCH_SIMULATIONS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };
    case CREATE_SIMULATION_SUCCESS:
      return {
        ...state,
        simulations: [...state.simulations, action.payload],
      };
    case UPDATE_SIMULATION_SUCCESS:
      return {
        ...state,
        simulations: state.simulations.map((simulation) =>
          simulation.id === action.payload.id ? action.payload : simulation
        ),
      };
    case DELETE_SIMULATION_SUCCESS:
      return {
        ...state,
        simulations: state.simulations.filter(
          (simulation) => simulation.id !== action.payload
        ),
      };
    default:
      return state;
  }
}
