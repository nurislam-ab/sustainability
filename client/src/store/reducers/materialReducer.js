import {
  FETCH_MATERIALS,
  FETCH_MATERIALS_SUCCESS,
  FETCH_MATERIALS_FAILURE,
  CREATE_MATERIAL_SUCCESS,
  UPDATE_MATERIAL_SUCCESS,
  DELETE_MATERIAL_SUCCESS,
} from '../actionTypes';

const initialState = {
  materials: [],
  loading: false,
  error: null,
};

export default function materialReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_MATERIALS:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_MATERIALS_SUCCESS:
      return {
        ...state,
        loading: false,
        materials: action.payload,
      };
    case FETCH_MATERIALS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };
    case CREATE_MATERIAL_SUCCESS:
      return {
        ...state,
        materials: [...state.materials, action.payload],
      };
    case UPDATE_MATERIAL_SUCCESS:
      return {
        ...state,
        materials: state.materials.map((material) =>
          material.id === action.payload.id ? action.payload : material
        ),
      };
    case DELETE_MATERIAL_SUCCESS:
      return {
        ...state,
        materials: state.materials.filter(
          (material) => material.id !== action.payload
        ),
      };
    default:
      return state;
  }
}
