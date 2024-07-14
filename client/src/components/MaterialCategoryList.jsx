import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { Table, Button, Space, message } from "antd";
import { EditOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import MaterialCategoryModal from "./MaterialCategoryModal";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteMaterialCategory,
  fetchMaterialCategories,
} from "../store/actions/materialCategoryActions";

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
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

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

  const handleModalClose = () => {
    setIsModalVisible(false);
    dispatch(fetchMaterialCategories());
  };

  const columns = [
    {
      title: "Category Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (text, record) => (
        <a onClick={() => onSelectCategory(record)}>{text}</a>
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
    },
  ];

  return (
    <div>
      <Table
        columns={columns}
        dataSource={categories}
        rowKey="id"
        loading={loading}
        pagination={false}
        defaultSortOrder="descend"
        sortDirections={["descend", "ascend"]}
        defaultSortFieldId="createdAt"
      />
      {isModalVisible && (
        <MaterialCategoryModal
          visible={isModalVisible}
          onClose={handleModalClose}
          category={selectedCategory}
        />
      )}
    </div>
  );
});

export default MaterialCategoryList;
