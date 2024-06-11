import {
  FETCH_PRODUCT_CATEGORIES,
  FETCH_PRODUCT_CATEGORIES_SUCCESS,
  FETCH_PRODUCT_CATEGORIES_FAILURE,
  CREATE_PRODUCT_CATEGORY_SUCCESS,
  UPDATE_PRODUCT_CATEGORY_SUCCESS,
  DELETE_PRODUCT_CATEGORY_SUCCESS,
  FETCH_PRODUCT_CATEGORY,
  FETCH_PRODUCT_CATEGORY_SUCCESS,
  FETCH_PRODUCT_CATEGORY_FAILURE,
} from "../actionTypes";

const initialState = {
  categories: [],
  loading: false,
  error: null,
};

export default function productCategoriesReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_PRODUCT_CATEGORIES:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_PRODUCT_CATEGORIES_SUCCESS:
      return {
        ...state,
        loading: false,
        categories: action.payload,
      };
    case FETCH_PRODUCT_CATEGORIES_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };
    case CREATE_PRODUCT_CATEGORY_SUCCESS:
      return {
        ...state,
        categories: [...state.categories, action.payload],
      };
    case UPDATE_PRODUCT_CATEGORY_SUCCESS:
      return {
        ...state,
        categories: state.categories.map((category) =>
          category.id === action.payload.id ? action.payload : category
        ),
      };
    case DELETE_PRODUCT_CATEGORY_SUCCESS:
      return {
        ...state,
        categories: state.categories.filter(
          (category) => category.id !== action.payload
        ),
      };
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
