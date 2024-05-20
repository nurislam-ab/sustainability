// src/components/MaterialView.js
import React, { useState, useEffect } from "react";
import { Card, Button, Space, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import axios from "axios";
import MaterialModal from "./MaterialModal";

const MaterialView = ({ materialId, onBack }) => {
  const [material, setMaterial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    fetchMaterial();
  }, [materialId]);

  const fetchMaterial = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:3001/api/materials/${materialId}`
      );
      setMaterial(response.data);
    } catch (error) {
      message.error("Failed to fetch material");
    }
    setLoading(false);
  };

  const handleEditMaterial = () => {
    setIsModalVisible(true);
  };

  const handleDeleteMaterial = async () => {
    try {
      await axios.delete(`http://localhost:3001/api/materials/${materialId}`);
      message.success("Material deleted successfully");
      onBack();
    } catch (error) {
      message.error("Failed to delete material");
    }
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    fetchMaterial();
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!material) {
    return <div>Material not found</div>;
  }

  return (
    <div>
      <Button onClick={onBack}>Back</Button>
      <Card
        title={
          <Space>
            {material.name}
            <Button icon={<EditOutlined />} onClick={handleEditMaterial} />
            <Button icon={<DeleteOutlined />} onClick={handleDeleteMaterial} />
          </Space>
        }
      >
        <p>Category: {material.MaterialCategory.name}</p>
      </Card>
      {isModalVisible && (
        <MaterialModal
          visible={isModalVisible}
          onClose={handleModalClose}
          material={material}
        />
      )}
    </div>
  );
};

export default MaterialView;
