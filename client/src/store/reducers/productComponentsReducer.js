import {
  FETCH_PRODUCT_COMPONENTS_REQUEST,
  FETCH_PRODUCT_COMPONENTS_SUCCESS,
  FETCH_PRODUCT_COMPONENTS_FAILURE,
  SAVE_COMPONENTS_REQUEST,
  SAVE_COMPONENTS_FAILURE,
  SAVE_COMPONENTS_SUCCESS,
} from "../actionTypes";

const initialState = {
  productComponents: [],
  loading: false,
  error: null,
};

const productComponentsReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_PRODUCT_COMPONENTS_REQUEST:
    case SAVE_COMPONENTS_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case FETCH_PRODUCT_COMPONENTS_SUCCESS:
      return {
        ...state,
        productComponents: action.payload,
        loading: false,
      };
    case FETCH_PRODUCT_COMPONENTS_FAILURE:
    case SAVE_COMPONENTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };
    case SAVE_COMPONENTS_SUCCESS:
      return {
        ...state,
        loading: false,
      };
    default:
      return state;
  }
};

export default productComponentsReducer;
