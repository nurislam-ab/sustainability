// src/components/CategoryModal.js
import React, { useEffect } from "react";
import { Modal, Form, Input, message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  createProductCategory,
  updateProductCategory,
} from "../store/actions/productCategoryActions";

const CategoryModal = ({ visible, onClose, category }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { success, error } = useSelector((state) => state.productCategories);

  useEffect(() => {
    if (category) {
      form.setFieldsValue({ name: category.name });
    } else {
      form.resetFields();
    }
  }, [category, form]);

  useEffect(() => {
    if (success) {
      message.success(
        category
          ? "Category updated successfully"
          : "Category created successfully"
      );
      onClose();
    }

    if (error) {
      message.error("Failed to save category");
    }
  }, [success, error, category, onClose]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (category) {
        await dispatch(updateProductCategory(category.id, values));
      } else {
        await dispatch(createProductCategory(values));
      }
      onClose();
    } catch (error) {
      message.error("Failed to save category");
    }
  };

  return (
    <Modal
      title={category ? "Edit Category" : "Add Category"}
      visible={visible}
      onOk={handleOk}
      onCancel={onClose}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Category Name"
          rules={[
            { required: true, message: "Please input the category name!" },
          ]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CategoryModal;
