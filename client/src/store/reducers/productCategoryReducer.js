import {
  FETCH_PRODUCT_CATEGORY,
  FETCH_PRODUCT_CATEGORY_SUCCESS,
  FETCH_PRODUCT_CATEGORY_FAILURE,
} from "../actionTypes";

const initialState = {
  category: {},
  loading: false,
  error: null,
};

export default function productCategoryReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_PRODUCT_CATEGORY:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_PRODUCT_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        category: action.payload,
      };
    case FETCH_PRODUCT_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };
    default:
      return state;
  }
}
