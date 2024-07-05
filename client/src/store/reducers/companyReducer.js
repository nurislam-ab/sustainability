import {
  FETCH_COMPANIES,
  FETCH_COMPANIES_SUCCESS,
  FETCH_COMPANIES_FAILURE,
  CREATE_COMPANY_SUCCESS,
  UPDATE_COMPANY_SUCCESS,
  DELETE_COMPANY_SUCCESS,
  DELETE_COMPANIES_BULK,
} from "../actionTypes";

const initialState = {
  companies: [],
  loading: false,
  error: null,
};

export default function companyReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_COMPANIES:
      return { ...state, loading: true, error: null };
    case FETCH_COMPANIES_SUCCESS:
      return { ...state, loading: false, companies: action.payload };
    case FETCH_COMPANIES_FAILURE:
      return { ...state, loading: false, error: action.error };
    case CREATE_COMPANY_SUCCESS:
      return { ...state, companies: [...state.companies, action.payload] };
    case UPDATE_COMPANY_SUCCESS:
      return {
        ...state,
        companies: state.companies.map((company) =>
          company.id === action.payload.id ? action.payload : company
        ),
      };
    case DELETE_COMPANY_SUCCESS:
      return {
        ...state,
        companies: state.companies.filter(
          (company) => company.id !== action.payload
        ),
      };
    case DELETE_COMPANIES_BULK:
      return {
        ...state,
        companies: state.companies.filter(
          (company) => !action.payload.includes(company.id)
        ),
      };
    default:
      return state;
  }
}
