import { applyMiddleware, createStore, compose } from "redux";
import { thunk } from "redux-thunk"; // Correct import for thunk
import rootReducer from "./reducers"; // Ensure you import your rootReducer
const initialState = {};
const middleware = [thunk];

const store = createStore(
  rootReducer,
  initialState,
  compose(
    applyMiddleware(...middleware),
    window.__REDUX_DEVTOOLS_EXTENSION__
      ? window.__REDUX_DEVTOOLS_EXTENSION__()
      : (f) => f
  )
);

export default store;
