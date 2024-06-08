import { combineReducers } from "redux";
import productReducer from "./productReducer";
import productCategoryReducer from "./productCategoryReducer";
import materialReducer from "./materialReducer";
import materialCategoryReducer from "./materialCategoryReducer";
import componentReducer from "./componentReducer";
import simulationReducer from "./simulationReducer";
import importReducer from "./importReducer";
import productCategoriesReducer from "./productCategoriesReducer";

const rootReducer = combineReducers({
  products: productReducer,
  productCategories: productCategoriesReducer,
  materials: materialReducer,
  materialCategories: materialCategoryReducer,
  components: componentReducer,
  simulations: simulationReducer,
  imports: importReducer,
  productCategory: productCategoryReducer,
});

export default rootReducer;
