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
import styled from "styled-components";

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

const MaterialListContainer = styled.div`
  position: relative;
  margin: 0 auto;
`;

const FooterContainer = styled.div`
  position: sticky;
  color: white;
  padding: 18px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1000;
  transition: height 0.3s;
  max-width: 768px;
  margin: 0 auto;
  bottom: 15px;
  left: 0;
  right: 0;
  border-radius: 10px;
`;

const FooterContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: start;
  width: 100%;
`;

const CollapseWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  background: #002766;
  padding: 10px;
  margin-left: 10px;
  border-radius: 5px;
`;

const ExpandedContent = styled.div`
  margin-top: 10px;
  display: block;
  padding: 10px;
  width: 100%;
  max-width: 768px;
  max-height: 360px;
  overflow-y: auto;
  background: rgba(0, 39, 102, 0.062); // semi-transparent background
  backdrop-filter: blur(10px); // blur effect
  border-radius: 5px;
`;

const ExpandedItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 5px;
  list-style: none;
  color: #2c3e50;
  border-bottom: 1px solid rgba(0, 39, 102, 0.1);
  padding-bottom: 5px;
`;

const FooterButton = styled(Button)`
  background-color: #ffd700 !important;
  color: #fff !important;
  padding: 25px 10px;
  display: flex;
  align-items: center;
  border: 2px solid transparent;

  &:hover {
    color: #ffd700 !important;
    background-color: #fff !important;
    border-color: #ffd700 !important;
    border: 2px solid #ffd700;
  }
`;

const DeleteButton = styled(Button)`
  color: #ff4d4f !important;
  padding: 0;
  display: flex;
  align-items: center;
  border: 2px solid transparent;
  transition: 0.3s;
  border-radius: 0;

  &:hover {
    color: #fff !important;
    border-bottom: 2px solid #ff4d4f !important;
    background-color: transparent !important;
  }
`;

const ClpExpButton = styled(Button)`
  color: #fff !important;
  padding: 0;
  display: flex;
  align-items: center;
  border: 2px solid transparent;
  transition: 0.3s;
  border-radius: 0;

  &:hover {
    color: #fff !important;
    border-bottom: 2px solid #fff !important;
    background-color: transparent !important;
  }
`;
