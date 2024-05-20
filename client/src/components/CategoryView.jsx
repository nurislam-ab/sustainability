import React, { useState, useEffect } from "react";
import { Card, Button, Space, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import axios from "axios";
import CategoryModal from "./CategoryModal";

const CategoryView = ({ categoryId, onBack }) => {
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    fetchCategory();
  }, [categoryId]);

  const fetchCategory = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:3001/api/product-categories/${categoryId}`
      );
      setCategory(response.data);
    } catch (error) {
      message.error("Failed to fetch category");
    }
    setLoading(false);
  };

  const handleEditCategory = () => {
    setIsModalVisible(true);
  };

  const handleDeleteCategory = async () => {
    try {
      await axios.delete(
        `http://localhost:3001/api/product-categories/${categoryId}`
      );
      message.success("Category deleted successfully");
      onBack();
    } catch (error) {
      message.error("Failed to delete category");
    }
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    fetchCategory();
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
