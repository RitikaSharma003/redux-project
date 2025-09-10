import { combineReducers } from "redux";
import { productReducer, selectedProductsReducer } from "./productReducer.jsx";

const reducers = combineReducers({
  allProducts: productReducer,
  product: selectedProductsReducer,
});
export default reducers;
