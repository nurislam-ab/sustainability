import {
  IMPORT_PRODUCTS,
  IMPORT_PRODUCTS_SUCCESS,
  IMPORT_PRODUCTS_FAILURE,
} from '../actionTypes';

const initialState = {
  importedData: null,
  loading: false,
  error: null,
};

export default function importReducer(state = initialState, action) {
  switch (action.type) {
    case IMPORT_PRODUCTS:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case IMPORT_PRODUCTS_SUCCESS:
      return {
        ...state,
        loading: false,
        importedData: action.payload,
      };
    case IMPORT_PRODUCTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };
    default:
      return state;
  }
}
