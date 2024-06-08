import { createStore, applyMiddleware, compose } from "redux";
import { thunk } from "redux-thunk"; // Correct import for thunk
import { composeWithDevTools } from "@redux-devtools/extension"; // Import composeWithDevTools
import rootReducer from "./reducers/index"; // Adjust the path as necessary

const initialState = {};
const middleware = [thunk];

const store = createStore(
  rootReducer,
  initialState,
  composeWithDevTools(applyMiddleware(...middleware)) // Use composeWithDevTools
);

export default store;
