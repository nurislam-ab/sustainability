// src/components/MaterialCategoryModal.js
import React, { useEffect } from "react";
import { Modal, Form, Input, message } from "antd";
import axios from "axios";

const MaterialCategoryModal = ({ visible, onClose, category }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (category) {
      form.setFieldsValue({ name: category.name });
    } else {
      form.resetFields();
    }
  }, [category, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (category) {
        await axios.put(
          `http://localhost:3001/api/material-categories/${category.id}`,
          values
        );
        message.success("Category updated successfully");
      } else {
        await axios.post(
          "http://localhost:3001/api/material-categories",
          values
        );
        message.success("Category created successfully");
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

export default MaterialCategoryModal;
