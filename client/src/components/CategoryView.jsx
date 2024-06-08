// src/components/CategoryView.js

import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Card, Button, Space, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import {
  fetchProductCategory,
  deleteProductCategory,
} from "../store/actions/productCategoryActions";
import CategoryModal from "./CategoryModal";

const CategoryView = ({ categoryId, onBack }) => {
  const dispatch = useDispatch();
  const { category, loading, error } = useSelector(
    (state) => state.productCategory
  );
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    dispatch(fetchProductCategory(categoryId));
  }, [categoryId, dispatch]);

  useEffect(() => {
    if (error) {
      message.error(error);
    }
  }, [error]);

  const handleEditCategory = () => {
    setIsModalVisible(true);
  };

  const handleDeleteCategory = () => {
    dispatch(deleteProductCategory(categoryId));
    onBack();
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    dispatch(fetchProductCategory(categoryId));
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!category) {
    return <div>Category not found</div>;
  }

  return (
    <div>
      <Button onClick={onBack}>Back</Button>
      <Card
        title={
          <Space>
            {category.name}
            <Button icon={<EditOutlined />} onClick={handleEditCategory} />
            <Button icon={<DeleteOutlined />} onClick={handleDeleteCategory} />
          </Space>
        }
      >
        <p>Number of Products: {category.productCount}</p>
        <ul>
          {category.products && category.products.length > 0 ? (
            category.products.map((product) => (
              <li key={product.id}>{product.name}</li>
            ))
          ) : (
            <p>No products found under this category</p>
          )}
        </ul>
      </Card>
      {isModalVisible && (
        <CategoryModal
          visible={isModalVisible}
          onClose={handleModalClose}
          category={category}
        />
      )}
    </div>
  );
};

export default CategoryView;
