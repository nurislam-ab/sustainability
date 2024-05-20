// src/actions/componentActions.js
import {
  IMPORT_COMPONENTS_BEGIN,
  IMPORT_COMPONENTS_SUCCESS,
  IMPORT_COMPONENTS_FAILURE,
} from "./types";
import axios from "axios";

export const importComponents = (file) => async (dispatch) => {
  dispatch({ type: IMPORT_COMPONENTS_BEGIN });

  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await axios.post(
      "http://localhost:3001/api/components/import",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    dispatch({
      type: IMPORT_COMPONENTS_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    dispatch({
      type: IMPORT_COMPONENTS_FAILURE,
      payload: error.message || "Error importing components",
    });
  }
};
