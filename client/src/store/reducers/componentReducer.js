import {
  FETCH_COMPONENTS,
  FETCH_COMPONENTS_SUCCESS,
  FETCH_COMPONENTS_FAILURE,
  CREATE_COMPONENT_SUCCESS,
  UPDATE_COMPONENT_SUCCESS,
  DELETE_COMPONENT_SUCCESS,
  GET_CHILDREN_SUCCESS,
} from '../actionTypes';

const initialState = {
  components: [],
  loading: false,
  error: null,
};

export default function componentReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_COMPONENTS:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_COMPONENTS_SUCCESS:
      return {
        ...state,
        loading: false,
        components: action.payload,
      };
    case FETCH_COMPONENTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };
    case CREATE_COMPONENT_SUCCESS:
      return {
        ...state,
        components: [...state.components, action.payload],
      };
    case UPDATE_COMPONENT_SUCCESS:
      return {
        ...state,
        components: state.components.map((component) =>
          component.id === action.payload.id ? action.payload : component
        ),
      };
    case DELETE_COMPONENT_SUCCESS:
      return {
        ...state,
        components: state.components.filter(
          (component) => component.id !== action.payload
        ),
      };
    case GET_CHILDREN_SUCCESS:
      return {
        ...state,
        components: state.components.map((component) =>
          component.id === action.payload.parentId
            ? { ...component, children: action.payload.children }
            : component
        ),
      };
    default:
      return state;
  }
}
