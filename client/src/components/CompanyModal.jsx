import React, { useEffect, useState } from "react";
import { Modal, Form, Input, message, Upload, Button } from "antd";
import { useDispatch } from "react-redux";
import { createCompany, updateCompany } from "../store/actions/companyActions";
import { UploadOutlined } from "@ant-design/icons";
import { checkCompanyName } from "../store/actions/companyActions";

const CompanyModal = ({ visible, onClose, company }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const [nameExists, setNameExists] = useState(false);
  const [checkingName, setCheckingName] = useState(false);

  useEffect(() => {
    if (company) {
      form.setFieldsValue(company);
    } else {
      form.resetFields();
    }
  }, [company, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      if (nameExists) {
        message.error(
          "Company name already exists. Please choose another name."
        );
        return;
      }

      const formData = new FormData();
      Object.keys(values).forEach((key) => {
        if (key === "logo" && values[key] && values[key][0]) {
          formData.append(key, values[key][0].originFileObj);
        } else {
          formData.append(key, values[key]);
        }
      });

      if (company) {
        await dispatch(updateCompany(company.id, formData));
        message.success("Company updated successfully");
      } else {
        await dispatch(createCompany(formData));
        message.success("Company created successfully");
      }
      onClose();
    } catch (error) {
      if (error.response && error.response.data) {
        message.error(`Failed to save company: ${error.response.data.message}`);
      } else {
        message.error("Failed to save company");
      }
      console.error("Failed to save company", error);
    }
  };

  const handleNameChange = async (e) => {
    const name = e.target.value;
    form.setFieldsValue({ name });

    if (!name) {
      setNameExists(false);
      return;
    }

    setCheckingName(true);
    try {
      const exists = await checkCompanyName(name);
      setNameExists(exists);
      if (exists) {
        form.setFields([
          {
            name: "name",
            errors: [
              "Company name already exists. Please choose another name.",
            ],
          },
        ]);
      } else {
        form.setFields([
          {
            name: "name",
            errors: [],
          },
        ]);
      }
    } catch (error) {
      console.error("Failed to check company name", error);
    } finally {
      setCheckingName(false);
    }
  };

  const beforeUpload = (file) => {
    const isImage =
      file.type === "image/jpeg" ||
      file.type === "image/png" ||
      file.type === "image/gif";
    if (!isImage) {
      message.error("You can only upload JPEG, PNG, or GIF files!");
    }
    return isImage || Upload.LIST_IGNORE;
  };

  return (
    <Modal
      title={company ? "Edit Company" : "Add Company"}
      visible={visible}
      onOk={handleOk}
      onCancel={onClose}
      confirmLoading={checkingName}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Name"
          rules={[
            { required: true, message: "Please input the company name!" },
          ]}
        >
          <Input onChange={handleNameChange} />
        </Form.Item>
        <Form.Item
          name="address"
          label="Address"
          rules={[{ required: true, message: "Please input a valid address!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="website"
          label="Website"
          rules={[
            {
              type: "url",
              required: true,
              message: "Please input a valid URL (e.g., https://example.com)!",
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="logo"
          label="Logo"
          valuePropName="fileList"
          getValueFromEvent={(e) => {
            if (Array.isArray(e)) {
              return e;
            }
            return e && e.fileList;
          }}
        >
          <Upload
            name="logo"
            beforeUpload={beforeUpload}
            maxCount={1}
            customRequest={({ file, onSuccess }) => {
              setTimeout(() => {
                onSuccess("ok");
              }, 0);
            }}
          >
            <Button icon={<UploadOutlined />}>Select File</Button>
          </Upload>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CompanyModal;
