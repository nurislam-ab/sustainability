import { combineReducers } from "redux";
import productReducer from "./productReducer";
import productCategoryReducer from "./productCategoryReducer";
import materialReducer from "./materialReducer";
import materialCategoryReducer from "./materialCategoryReducer";
import componentReducer from "./componentReducer";
import simulationReducer from "./simulationReducer";
import importReducer from "./importReducer";
import productCategoriesReducer from "./productCategoriesReducer";
import materialCategoriesReducer from "./materialCategoriesReducer";
import productComponentsReducer from "./productComponentsReducer";
import supplierReducer from "./supplierReducer";
import companyReducer from "./companyReducer";

const rootReducer = combineReducers({
  products: productReducer,
  productCategories: productCategoriesReducer,
  materials: materialReducer,
  materialCategories: materialCategoriesReducer,
  components: componentReducer,
  simulations: simulationReducer,
  imports: importReducer,
  productCategory: productCategoryReducer,
  materialCategory: materialCategoryReducer,
  productComponents: productComponentsReducer,
  suppliers: supplierReducer,
  companies: companyReducer,
});

export default rootReducer;
