// import { api } from "../../utils/api";

// import {
//   FETCH_COMPANIES,
//   FETCH_COMPANIES_SUCCESS,
//   FETCH_COMPANIES_FAILURE,
//   CREATE_COMPANY_SUCCESS,
//   UPDATE_COMPANY_SUCCESS,
//   DELETE_COMPANY_SUCCESS,
//   DELETE_COMPANIES_BULK,
// } from "../actionTypes";

// export const fetchCompanies = () => async (dispatch) => {
//   dispatch({ type: FETCH_COMPANIES });
//   try {
//     const response = await api.get(`/companies`);
//     dispatch({ type: FETCH_COMPANIES_SUCCESS, payload: response.data });
//   } catch (error) {
//     dispatch({ type: FETCH_COMPANIES_FAILURE, error: error.message });
//   }
// };

// export const createCompany = (company) => async (dispatch) => {
//   try {
//     const formData = new FormData();
//     Object.keys(company).forEach((key) => {
//       formData.append(key, company[key]);
//     });
//     const response = await api.post(`/companies`, formData, {
//       headers: {
//         "Content-Type": "multipart/form-data",
//       },
//     });
//     dispatch({ type: CREATE_COMPANY_SUCCESS, payload: response.data });
//   } catch (error) {
//     console.error("Failed to create company", error);
//     if (error.response && error.response.data) {
//       throw new Error(`Validation error: ${error.response.data.message}`);
//     }
//     throw error;
//   }
// };

// export const updateCompany = (id, company) => async (dispatch) => {
//   try {
//     const formData = new FormData();
//     Object.keys(company).forEach((key) => {
//       formData.append(key, company[key]);
//     });
//     const response = await api.put(`/companies/${id}`, formData, {
//       headers: {
//         "Content-Type": "multipart/form-data",
//       },
//     });
//     dispatch({ type: UPDATE_COMPANY_SUCCESS, payload: response.data });
//   } catch (error) {
//     console.error("Failed to update company", error);
//     if (error.response && error.response.data) {
//       throw new Error(`Validation error: ${error.response.data.message}`);
//     }
//     throw error;
//   }
// };

// export const deleteCompany = (id) => async (dispatch) => {
//   try {
//     await api.delete(`/companies/${id}`);
//     dispatch({ type: DELETE_COMPANY_SUCCESS, payload: id });
//   } catch (error) {
//     console.error("Failed to delete company", error);
//   }
// };

// export const deleteCompaniesBulk = (ids) => async (dispatch) => {
//   try {
//     await api.post("/companies/bulk-delete", { ids });
//     dispatch({
//       type: DELETE_COMPANIES_BULK,
//       payload: ids,
//     });
//     dispatch(fetchCompanies()); // Refresh the list
//   } catch (error) {
//     console.error("Failed to delete companies", error);
//   }
// };

import { api } from "../../utils/api";

import {
  FETCH_COMPANIES,
  FETCH_COMPANIES_SUCCESS,
  FETCH_COMPANIES_FAILURE,
  CREATE_COMPANY_SUCCESS,
  UPDATE_COMPANY_SUCCESS,
  DELETE_COMPANY_SUCCESS,
  DELETE_COMPANIES_BULK,
} from "../actionTypes";

export const fetchCompanies = () => async (dispatch) => {
  dispatch({ type: FETCH_COMPANIES });
  try {
    const response = await api.get(`/companies`);
    dispatch({ type: FETCH_COMPANIES_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: FETCH_COMPANIES_FAILURE, error: error.message });
  }
};

export const createCompany = (formData) => async (dispatch) => {
  console.log("formData company", formData);
  try {
    const response = await api.post(`/companies`, formData, {
      // headers: {
      //   "Content-Type": "multipart/form-data",
      // },
    });
    dispatch({ type: CREATE_COMPANY_SUCCESS, payload: response.data });
  } catch (error) {
    console.error("Failed to create company", error);
    if (error.response && error.response.data) {
      throw new Error(`Validation error: ${error.response.data.message}`);
    }
    throw error;
  }
};

export const updateCompany = (id, formData) => async (dispatch) => {
  try {
    const response = await api.put(`/companies/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    dispatch({ type: UPDATE_COMPANY_SUCCESS, payload: response.data });
  } catch (error) {
    console.error("Failed to update company", error);
    if (error.response && error.response.data) {
      throw new Error(`Validation error: ${error.response.data.message}`);
    }
    throw error;
  }
};

export const deleteCompany = (id) => async (dispatch) => {
  try {
    await api.delete(`/companies/${id}`);
    dispatch({ type: DELETE_COMPANY_SUCCESS, payload: id });
  } catch (error) {
    console.error("Failed to delete company", error);
  }
};

export const deleteCompaniesBulk = (ids) => async (dispatch) => {
  try {
    await api.post("/companies/bulk-delete", { ids });
    dispatch({
      type: DELETE_COMPANIES_BULK,
      payload: ids,
    });
    dispatch(fetchCompanies()); // Refresh the list
  } catch (error) {
    console.error("Failed to delete companies", error);
  }
};

export const checkCompanyName = async (name) => {
  try {
    const response = await api.get(`/companies/check-name?`, {
      params: { name },
    });
    return response.data.exists;
  } catch (error) {
    console.error("Failed to check company name 2", error);
    throw error;
  }
};
