// src/components/MaterialModal.js
import React, { useEffect, useState } from "react";
import { Modal, Form, Input, Select, message, InputNumber } from "antd";
import axios from "axios";

const { Option } = Select;

const MaterialModal = ({ visible, onClose, material }) => {
  const [form] = Form.useForm();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
    if (material) {
      form.setFieldsValue({
        name: material.name,
        category_id: material.category_id,
        factor_value: material.factor_value,
      });
    } else {
      form.resetFields();
    }
  }, [material, form]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3001/api/material-categories"
      );
      setCategories(response.data);
    } catch (error) {
      message.error("Failed to fetch categories");
    }
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (material) {
        await axios.put(
          `http://localhost:3001/api/materials/${material.id}`,
          values
        );
        message.success("Material updated successfully");
      } else {
        await axios.post("http://localhost:3001/api/materials", values);
        message.success("Material created successfully");
      }
      onClose();
    } catch (error) {
      message.error("Failed to save material");
    }
  };

  return (
    <Modal
      title={material ? "Edit Material" : "Add Material"}
      visible={visible}
      onOk={handleOk}
      onCancel={onClose}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Material Name"
          rules={[
            { required: true, message: "Please input the material name!" },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="factor_value"
          label="factor_value"
          rules={[{ required: true }]}
        >
          <InputNumber />
        </Form.Item>
        <Form.Item
          name="category_id"
          label="Category"
          rules={[{ required: true, message: "Please select a category!" }]}
        >
          <Select placeholder="Select a category" allowClear>
            {categories.map((category) => (
              <Option key={category.id} value={category.id}>
                {category.name}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default MaterialModal;
