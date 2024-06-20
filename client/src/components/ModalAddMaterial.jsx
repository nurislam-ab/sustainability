import React, { useState } from 'react';
import { Modal, Button, Form, Input } from 'antd';

const ModalAddMaterial = ({ isOpen, onClose, onAddMaterial }) => {
  const [form] = Form.useForm();

  const handleSave = () => {
    form.validateFields().then(values => {
      onAddMaterial(values);
      onClose();
      form.resetFields();
    });
  };

  return (
    <Modal
      title="Add newwwwwwww material"
      visible={isOpen}
      onCancel={onClose}
      footer={[
        <Button key="cancel" onClick={onClose}>
          Cancel
        </Button>,
        <Button key="add" type="primary" onClick={handleSave}>
          Add Material
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Material Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="emissionCategory" label="Emission Category" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="mcf" label="Mcf (kg CO₂e per kg)" rules={[{ required: true }]}>
          <Input type="number" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalAddMaterial;
