// reducers/supplierReducer.js

import {
  FETCH_SUPPLIERS,
  FETCH_SUPPLIERS_SUCCESS,
  FETCH_SUPPLIERS_FAILURE,
  CREATE_SUPPLIER_SUCCESS,
  UPDATE_SUPPLIER_SUCCESS,
  DELETE_SUPPLIER_SUCCESS,
  DELETE_SUPPLIERS_BULK,
} from "../actionTypes";

const initialState = {
  suppliers: [],
  loading: false,
  error: null,
};

export default function supplierReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_SUPPLIERS:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_SUPPLIERS_SUCCESS:
      return {
        ...state,
        loading: false,
        suppliers: action.payload,
      };
    case FETCH_SUPPLIERS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };
    case CREATE_SUPPLIER_SUCCESS:
      return {
        ...state,
        suppliers: [...state.suppliers, action.payload],
      };
    case UPDATE_SUPPLIER_SUCCESS:
      return {
        ...state,
        suppliers: state.suppliers.map((supplier) =>
          supplier.id === action.payload.id ? action.payload : supplier
        ),
      };
    case DELETE_SUPPLIER_SUCCESS:
      return {
        ...state,
        suppliers: state.suppliers.filter(
          (supplier) => supplier.id !== action.payload
        ),
      };
    case DELETE_SUPPLIERS_BULK:
      return {
        ...state,
        suppliers: state.suppliers.filter(
          (supplier) => !action.payload.includes(supplier.id)
        ),
      };
    default:
      return state;
  }
}
