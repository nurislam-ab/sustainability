import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { Table, Button, Space, message, Checkbox } from "antd";
import { EditOutlined, DeleteOutlined, CloseOutlined } from "@ant-design/icons";
import MaterialCategoryModal from "./MaterialCategoryModal";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteMaterialCategory,
  fetchMaterialCategories,
  deleteCategoriesBulk,
} from "../store/actions/materialCategoryActions";
import styled from "styled-components";

import {
  FooterContainer,
  FooterContent,
  FooterButton,
  DeleteButton,
  ClpExpButton,
  ExpandedContent,
  ExpandedItem,
  CollapseWrapper,
} from "../components/styledComponents";

const MaterialCategoryList = forwardRef(({ onSelectCategory }, ref) => {
  const dispatch = useDispatch();
  const { categories, loading, error } = useSelector(
    (state) =>
      state.materialCategories || {
        categories: [],
        loading: false,
        error: null,
      }
  );
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    dispatch(fetchMaterialCategories());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      message.error("Failed to fetch material categories");
    }
  }, [error]);

  useImperativeHandle(ref, () => ({
    fetchCategories: () => dispatch(fetchMaterialCategories()),
  }));

  const handleEditCategory = (category) => {
    setSelectedCategory(category);
    setIsModalVisible(true);
  };

  const handleDeleteCategory = async (id) => {
    dispatch(deleteMaterialCategory(id))
      .then(() => {
        dispatch(fetchMaterialCategories());
        message.success("Material Category deleted successfully");
      })
      .catch(() => {
        message.error("Failed to delete material category");
      });
  };

  const handleBulkDelete = () => {
    dispatch(deleteCategoriesBulk(selectedRowKeys));
    setSelectedRowKeys([]);
  };

  const handleSelectCategory = (category) => {
    onSelectCategory(category);
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRowKeys(categories.map((category) => category.id));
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
    dispatch(fetchMaterialCategories());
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
      title: "Category Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (text, record) => (
        <a onClick={() => handleSelectCategory(record)}>{text}</a>
      ),
    },
    {
      title: "Created Date",
      dataIndex: "createdAt",
      key: "createdAt",
      sorter: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      defaultSortOrder: "ascend",
      render: (text) => new Date(text).toLocaleString(),
    },
    {
      title: "Number of Materials",
      dataIndex: "materialCount",
      key: "materialCount",
      sorter: (a, b) => a.materialCount - b.materialCount,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEditCategory(record)}
          />
          <Button
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteCategory(record.id)}
          />
        </Space>
      ),
      width: 120,
    },
  ];

  return (
    <MaterialCategoryListContainer>
      <Table
        columns={columns}
        dataSource={categories}
        rowKey="id"
        loading={loading}
        pagination={true}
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
                {categories
                  .filter((category) => selectedRowKeys.includes(category.id))
                  .map((category) => (
                    <ExpandedItem key={category.id}>
                      {category.name}
                      <Button
                        type="link"
                        icon={<CloseOutlined />}
                        onClick={() => handleRemoveSelection(category.id)}
                      />
                    </ExpandedItem>
                  ))}
              </ul>
            </ExpandedContent>
          )}
        </FooterContainer>
      )}
      {isModalVisible && (
        <MaterialCategoryModal
          visible={isModalVisible}
          onClose={handleModalClose}
          category={selectedCategory}
        />
      )}
    </MaterialCategoryListContainer>
  );
});

export default MaterialCategoryList;

const MaterialCategoryListContainer = styled.div`
  position: relative;
  margin: 0 auto;
`;
