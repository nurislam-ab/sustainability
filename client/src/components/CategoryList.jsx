import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { Table, Button, Space, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProductCategories,
  deleteProductCategory,
} from "../store/actions/productCategoryActions";
import CategoryModal from "./CategoryModal";

const CategoryList = forwardRef(({ onSelectCategory }, ref) => {
  const dispatch = useDispatch();
  const { categories, loading, error } = useSelector(
    (state) =>
      state.productCategories || { categories: [], loading: false, error: null }
  );
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    dispatch(fetchProductCategories());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      message.error("Failed to fetch categories");
    }
  }, [error]);

  useImperativeHandle(ref, () => ({
    fetchCategories: () => dispatch(fetchProductCategories()),
  }));

  const handleEditCategory = (category) => {
    setSelectedCategory(category);
    setIsModalVisible(true);
  };

  const handleDeleteCategory = (id) => {
    dispatch(deleteProductCategory(id))
      .then(() => {
        dispatch(fetchProductCategories());
        message.success("Category deleted successfully");
      })
      .catch(() => {
        message.error("Failed to delete category");
      });
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    dispatch(fetchProductCategories());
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
      title: "Number of Products",
      dataIndex: "productCount",
      key: "productCount",
      sorter: (a, b) => a.productCount - b.productCount,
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
        pagination={true}
      />
      {isModalVisible && (
        <CategoryModal
          visible={isModalVisible}
          onClose={handleModalClose}
          category={selectedCategory}
        />
      )}
    </div>
  );
});

export default CategoryList;
