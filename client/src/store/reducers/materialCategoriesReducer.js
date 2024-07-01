import {
  FETCH_MATERIAL_CATEGORIES,
  FETCH_MATERIAL_CATEGORIES_SUCCESS,
  FETCH_MATERIAL_CATEGORIES_FAILURE,
  CREATE_MATERIAL_CATEGORY_SUCCESS,
  UPDATE_MATERIAL_CATEGORY_SUCCESS,
  DELETE_MATERIAL_CATEGORY_SUCCESS,
} from "../actionTypes";

const initialState = {
  categories: [],
  loading: false,
  error: null,
};

export default function materialCategoriesReducer(
  state = initialState,
  action
) {
  switch (action.type) {
    case FETCH_MATERIAL_CATEGORIES:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_MATERIAL_CATEGORIES_SUCCESS:
      return {
        ...state,
        loading: false,
        categories: action.payload,
      };
    case FETCH_MATERIAL_CATEGORIES_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };
    case CREATE_MATERIAL_CATEGORY_SUCCESS:
      return {
        ...state,
        categories: [...state.categories, action.payload],
      };
    case UPDATE_MATERIAL_CATEGORY_SUCCESS:
      return {
        ...state,
        categories: state.categories.map((category) =>
          category.id === action.payload.id ? action.payload : category
        ),
      };
    case DELETE_MATERIAL_CATEGORY_SUCCESS:
      return {
        ...state,
        categories: state.categories.filter(
          (category) => category.id !== action.payload
        ),
      };
    default:
      return state;
  }
}
