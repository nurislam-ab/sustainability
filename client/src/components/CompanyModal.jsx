// import React, { useEffect } from "react";
// import { Modal, Form, Input, message } from "antd";
// import { useDispatch } from "react-redux";
// import { createCompany, updateCompany } from "../store/actions/companyActions";

// const CompanyModal = ({ visible, onClose, company }) => {
//   const [form] = Form.useForm();
//   const dispatch = useDispatch();

//   useEffect(() => {
//     if (company) {
//       form.setFieldsValue(company);
//     } else {
//       form.resetFields();
//     }
//   }, [company, form]);

//   const handleOk = async () => {
//     try {
//       const values = await form.validateFields();
//       if (company) {
//         await dispatch(updateCompany(company.id, values));
//         message.success("Company updated successfully");
//       } else {
//         await dispatch(createCompany(values));
//         message.success("Company created successfully");
//       }
//       onClose();
//     } catch (error) {
//       if (error.response && error.response.data) {
//         message.error(`Failed to save company: ${error.response.data.message}`);
//       } else {
//         message.error("Failed to save company");
//       }
//       console.error("Failed to save company", error);
//     }
//   };

//   return (
//     <Modal
//       title={company ? "Edit Company" : "Add Company"}
//       visible={visible}
//       onOk={handleOk}
//       onCancel={onClose}
//     >
//       <Form form={form} layout="vertical">
//         <Form.Item
//           name="name"
//           label="Name"
//           rules={[
//             { required: true, message: "Please input the company name!" },
//           ]}
//         >
//           <Input />
//         </Form.Item>
//         <Form.Item
//           name="address"
//           label="Address"
//           rules={[{ required: true, message: "Please input a valid address!" }]}
//         >
//           <Input />
//         </Form.Item>
//         <Form.Item
//           name="website"
//           label="Website"
//           rules={[
//             {
//               type: "url",
//               message: "Please input a valid URL (e.g., https://example.com)!",
//             },
//           ]}
//         >
//           <Input />
//         </Form.Item>
//         <Form.Item
//           name="logo"
//           label="Logo"
//           valuePropName="file"
//           getValueFromEvent={(e) => (e.file ? e.file : e)}
//           rules={[
//             {
//               required: true,
//               message: "Please upload a valid logo file!",
//               validator: (_, value) =>
//                 value && value.type.startsWith("image/")
//                   ? Promise.resolve()
//                   : Promise.reject(
//                       "The logo must be an image file (e.g., .png, .jpg)!"
//                     ),
//             },
//           ]}
//         >
//           <Input type="file" />
//         </Form.Item>
//       </Form>
//     </Modal>
//   );
// };

// export default CompanyModal;

import React, { useEffect } from "react";
import { Modal, Form, Input, message, Upload, Button } from "antd";
import { useDispatch } from "react-redux";
import { createCompany, updateCompany } from "../store/actions/companyActions";
import { UploadOutlined } from "@ant-design/icons";

const CompanyModal = ({ visible, onClose, company }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();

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
      const formData = new FormData();

      Object.keys(values).forEach((key) => {
        if (key === "logo" && values[key] && values[key].file) {
          formData.append(key, values[key].file.originFileObj);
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
      if (error.message.includes("notNull Violation")) {
        message.error("Company name cannot be null");
      } else if (error.response && error.response.data) {
        message.error(`Failed to save company: ${error.response.data.message}`);
      } else {
        message.error("Failed to save company");
      }
      console.error("Failed to save company", error);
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
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Name"
          rules={[
            { required: true, message: "Please input the company name!" },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="address" label="Address">
          <Input />
        </Form.Item>
        <Form.Item
          name="website"
          label="Website"
          rules={[
            {
              type: "url",
              message: "Please input a valid URL (e.g., https://example.com)!",
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="logo" label="Logo">
          <Upload name="logo" beforeUpload={beforeUpload} maxCount={1}>
            <Button icon={<UploadOutlined />}>Select File</Button>
          </Upload>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CompanyModal;
