import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { Table, Button, Space, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import axios from "axios";
import MaterialModal from "./MaterialModal";
import { api } from "../utils/api";

const MaterialList = forwardRef(({ onSelectMaterial }, ref) => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    fetchMaterials();
  }, []);

  useImperativeHandle(ref, () => ({
    fetchMaterials,
  }));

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
      render: (text, record) => <a>{text}</a>,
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
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      sorter: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      defaultSortOrder: "descend",
      render: (text) => new Date(text).toLocaleString(),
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
      <Table
        columns={columns}
        dataSource={materials}
        rowKey="id"
        loading={loading}
        defaultSortOrder="descend"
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
});

export default MaterialList;
