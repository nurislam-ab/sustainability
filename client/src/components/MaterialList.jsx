// src/components/MaterialList.js
import React, { useState, useEffect } from "react";
import { Table, Button, Space, message } from "antd";
import { EditOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import axios from "axios";
import MaterialModal from "./MaterialModal";
import { api } from "../utils/api";

const MaterialList = ({ onSelectMaterial }) => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    setLoading(true);
    try {
      const response = await api.get("/materials");
      setMaterials(response.data);
    } catch (error) {
      message.error("Failed to fetch materials");
    }
    setLoading(false);
  };

  const handleEditMaterial = (material) => {
    setSelectedMaterial(material);
    setIsModalVisible(true);
  };

  const handleDeleteMaterial = async (id) => {
    try {
      await api.delete(`/materials/${id}`);
      fetchMaterials();
      message.success("Material deleted successfully");
    } catch (error) {
      message.error("Failed to delete material");
    }
  };

  const handleAddMaterial = () => {
    setSelectedMaterial(null);
    setIsModalVisible(true);
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    fetchMaterials();
  };

  const columns = [
    {
      title: "Material Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (text, record) => (
        // <a onClick={() => onSelectMaterial(record)}>{text}</a>
        <a>{text}</a>
      ),
    },
    {
      title: "Category",
      dataIndex: ["materialCategory", "name"],
      key: "category",
      sorter: (a, b) =>
        a.materialCategory.name.localeCompare(b.materialCategory.name),
    },
    {
      title: "Supplier",
      dataIndex: ["supplier", "name"],
      key: "supplier",
      sorter: (a, b) => a.supplier.name.localeCompare(b.supplier.name),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEditMaterial(record)}
          />
          <Button
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteMaterial(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={handleAddMaterial}
        style={{ marginBottom: "16px" }}
      >
        Add New Material
      </Button>
      <Table
        columns={columns}
        dataSource={materials}
        rowKey="id"
        loading={loading}
      />
      {isModalVisible && (
        <MaterialModal
          visible={isModalVisible}
          onClose={handleModalClose}
          material={selectedMaterial}
        />
      )}
    </div>
  );
};

export default MaterialList;
