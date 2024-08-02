import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { Table, Button, Space, message, Checkbox } from "antd";
import { EditOutlined, DeleteOutlined, CloseOutlined } from "@ant-design/icons";
import MaterialModal from "./MaterialModal";
import { api } from "../utils/api";

import {
  FooterButton,
  FooterContainer,
  FooterContent,
  CollapseWrapper,
  ExpandedContent,
  ExpandedItem,
  DeleteButton,
  ClpExpButton,
  MaterialListContainer,
} from "./styledComponents";

const MaterialList = forwardRef(({ onSelectMaterial }, ref) => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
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

  const handleBulkDelete = async () => {
    try {
      await Promise.all(
        selectedRowKeys.map((id) => api.delete(`/materials/${id}`))
      );
      fetchMaterials();
      setSelectedRowKeys([]);
      message.success("Selected materials deleted successfully");
    } catch (error) {
      message.error("Failed to delete selected materials");
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRowKeys(materials.map((material) => material.id));
    } else {
      setSelectedRowKeys([]);
    }
  };

  const handleSelectRow = (id) => {
    const newSelectedRowKeys = selectedRowKeys.includes(id)
      ? selectedRowKeys.filter((key) => key !== id)
      : [...selectedRowKeys, id];
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const handleClearSelection = () => {
    setSelectedRowKeys([]);
  };

  const handleRemoveSelection = (id) => {
    setSelectedRowKeys(selectedRowKeys.filter((key) => key !== id));
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    fetchMaterials();
  };

  const columns = [
    {
      title: <Checkbox onChange={(e) => handleSelectAll(e.target.checked)} />,
      dataIndex: "checkbox",
      render: (_, record) => (
        <Checkbox
          checked={selectedRowKeys.includes(record.id)}
          onChange={() => handleSelectRow(record.id)}
        />
      ),
    },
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
      defaultSortOrder: "ascend",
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
      width: 120,
    },
  ];

  return (
    <MaterialListContainer>
      <Table
        columns={columns}
        dataSource={materials}
        rowKey="id"
        loading={loading}
        defaultSortOrder="descend"
      />
      {selectedRowKeys.length > 0 && (
        <FooterContainer expanded={isExpanded}>
          <FooterContent>
            <FooterButton
              type="link"
              icon={<CloseOutlined />}
              onClick={handleClearSelection}
            >
              Clear selection
            </FooterButton>
            <CollapseWrapper>
              <span>Selected: {selectedRowKeys.length}</span>

              <DeleteButton
                type="danger"
                icon={<DeleteOutlined />}
                onClick={handleBulkDelete}
              >
                Delete selected items
              </DeleteButton>
              <ClpExpButton
                type="link"
                onClick={() => setIsExpanded(!isExpanded)}
              >
                {isExpanded ? "Collapse" : "Expand"}
              </ClpExpButton>
            </CollapseWrapper>
          </FooterContent>
          {isExpanded && (
            <ExpandedContent>
              <ul>
                {materials
                  .filter((material) => selectedRowKeys.includes(material.id))
                  .map((material) => (
                    <ExpandedItem key={material.id}>
                      {material.name}
                      <Button
                        type="link"
                        icon={<CloseOutlined />}
                        onClick={() => handleRemoveSelection(material.id)}
                      />
                    </ExpandedItem>
                  ))}
              </ul>
            </ExpandedContent>
          )}
        </FooterContainer>
      )}
      {isModalVisible && (
        <MaterialModal
          visible={isModalVisible}
          onClose={handleModalClose}
          material={selectedMaterial}
        />
      )}
    </MaterialListContainer>
  );
});

export default MaterialList;
