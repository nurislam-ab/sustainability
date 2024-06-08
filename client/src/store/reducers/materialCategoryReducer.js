import {
  FETCH_MATERIAL_CATEGORY,
  FETCH_MATERIAL_CATEGORY_SUCCESS,
  FETCH_MATERIAL_CATEGORY_FAILURE,
} from "../actionTypes";

const initialState = {
  category: {},
  loading: false,
  error: null,
};

export default function materialCategoryReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_MATERIAL_CATEGORY:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_MATERIAL_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        category: action.payload,
      };
    case FETCH_MATERIAL_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };
    default:
      return state;
  }
}
