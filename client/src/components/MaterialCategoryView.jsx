import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Card, Button, Space, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import MaterialCategoryModal from "./MaterialCategoryModal";
import {
  deleteMaterialCategory,
  fetchMaterialCategory,
} from "../store/actions/materialCategoryActions";

const MaterialCategoryView = ({ categoryId, onBack }) => {
  const dispatch = useDispatch();
  const { category, loading, error } = useSelector(
    (state) => state.materialCategory
  );
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    dispatch(fetchMaterialCategory(categoryId));
  }, [categoryId, dispatch]);

  useEffect(() => {
    if (error) {
      message.error(error);
    }
  }, [error]);

  const handleEditCategory = () => {
    setIsModalVisible(true);
  };

  const handleDeleteCategory = async () => {
    dispatch(deleteMaterialCategory(categoryId));
    onBack();
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    dispatch(fetchMaterialCategory(categoryId));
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
        <p>Number of Materials: {category.materialCount}</p>
        <ul>
          {category.materials && category.materials.length > 0 ? (
            category.materials.map((material) => (
              <li key={material.id}>{material.name}</li>
            ))
          ) : (
            <p>No materials found under this category</p>
          )}
        </ul>
      </Card>
      {isModalVisible && (
        <MaterialCategoryModal
          visible={isModalVisible}
          onClose={handleModalClose}
          category={category}
        />
      )}
    </div>
  );
};

export default MaterialCategoryView;
