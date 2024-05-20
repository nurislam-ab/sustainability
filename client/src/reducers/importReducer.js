// src/reducers/componentReducer.js
import {
  IMPORT_COMPONENTS_BEGIN,
  IMPORT_COMPONENTS_SUCCESS,
  IMPORT_COMPONENTS_FAILURE,
} from "../actions/types";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const componentReducer = (state = initialState, action) => {
  switch (action.type) {
    case IMPORT_COMPONENTS_BEGIN:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case IMPORT_COMPONENTS_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
      };
    case IMPORT_COMPONENTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default componentReducer;
