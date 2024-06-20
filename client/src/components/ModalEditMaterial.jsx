import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Input } from 'antd';

const ModalEditMaterial = ({ isOpen, material, onClose, onSaveMaterial, onDeleteMaterial }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue(material);
  }, [material]);

  const handleSave = () => {
    form.validateFields().then(values => {
      onSaveMaterial({ ...material, ...values });
      onClose();
    });
  };

  const handleDelete = () => {
    onDeleteMaterial(material);
    onClose();
  };

  return (
    <Modal
      title="Edit material"
      visible={isOpen}
      onCancel={onClose}
      footer={[
        <Button key="delete" type="danger" onClick={handleDelete}>
          Delete material
        </Button>,
        <Button key="cancel" onClick={onClose}>
          Cancel
        </Button>,
        <Button key="save" type="primary" onClick={handleSave}>
          Save Changes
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

export default ModalEditMaterial;
