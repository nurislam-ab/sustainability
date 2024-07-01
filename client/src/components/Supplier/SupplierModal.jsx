import React, { useEffect } from "react";
import { Modal, Form, Input, message } from "antd";
import { useDispatch } from "react-redux";
import {
  createSupplier,
  updateSupplier,
} from "../../store/actions/supplierActions";

const SupplierModal = ({ visible, onClose, supplier }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();

  useEffect(() => {
    if (supplier) {
      form.setFieldsValue(supplier);
    } else {
      form.resetFields();
    }
  }, [supplier, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (supplier) {
        dispatch(updateSupplier({ ...supplier, ...values }));
        message.success("Supplier updated successfully");
      } else {
        dispatch(createSupplier(values));
        message.success("Supplier created successfully");
      }
      onClose();
    } catch (error) {
      message.error("Failed to save supplier");
    }
  };

  return (
    <Modal
      title={supplier ? "Edit Supplier" : "Add Supplier"}
      visible={visible}
      onOk={handleOk}
      onCancel={onClose}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Name"
          rules={[
            { required: true, message: "Please input the supplier name!" },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="address" label="Address">
          <Input />
        </Form.Item>
        <Form.Item name="website" label="Website">
          <Input />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[{ type: "email", message: "Please input a valid email!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="phone_number" label="Phone">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default SupplierModal;
