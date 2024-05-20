import React, { useEffect } from "react";
import { connect } from "react-redux";
import { getProducts } from "../actions/productActions";

const ProductsList = ({ getProducts, products }) => {
  useEffect(() => {
    getProducts();
  }, [getProducts]);

  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>{product.product_name}</div>
      ))}
    </div>
  );
};

const mapStateToProps = (state) => ({
  products: state.product.products,
});

export default connect(mapStateToProps, { getProducts })(ProductsList);
