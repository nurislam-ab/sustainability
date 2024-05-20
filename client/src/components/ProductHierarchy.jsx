// src/components/ProductHierarchy.js
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../actions/productActions";

const ProductHierarchy = () => {
  const dispatch = useDispatch();
  const { products, error } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const renderComponents = (components) => {
    return components.map((component) => (
      <ul key={component.id}>
        <li>
          {component.product_name}
          {component.children && renderComponents(component.children)}
        </li>
      </ul>
    ));
  };

  const buildHierarchy = (products) => {
    const productMap = {};
    products.forEach((product) => {
      productMap[product.id] = { ...product, children: [] };
    });

    const hierarchy = [];
    products.forEach((product) => {
      if (product.parent_id) {
        productMap[product.parent_id].children.push(productMap[product.id]);
      } else {
        hierarchy.push(productMap[product.id]);
      }
    });

    return hierarchy;
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!products.length) {
    return <div>Loading...</div>;
  }

  const hierarchy = buildHierarchy(products);

  return (
    <div>
      <h1>Product Hierarchy</h1>
      {hierarchy.map((product) => (
        <div key={product.id}>
          <h2>{product.product_name}</h2>
          {renderComponents(product.children)}
        </div>
      ))}
    </div>
  );
};

export default ProductHierarchy;
