import { combineReducers } from "redux";
import productReducer from "./productReducer";
import componentReducer from "./importReducer";

export default combineReducers({
  product: productReducer,
  component: componentReducer,
});
