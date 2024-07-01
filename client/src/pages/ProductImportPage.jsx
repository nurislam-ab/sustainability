import React, { useState } from "react";
import { Layout, Form, Input, Button, Table, Select, message, Upload } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import axios from "axios";
import JSZip from "jszip";
const { Header, Content } = Layout;
const { Dragger } = Upload;
const { Option } = Select;



function ProductImportPage() {
  const [components, setComponents] = useState([]);
  const [form] = Form.useForm();

  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0];
    const zip = new JSZip();
    const content = await zip.loadAsync(file);
    const xlsxFile = content.files["data.xlsx"].async("blob");
    const imageData = content.files["image.png"].async("blob");

    const formData = new FormData();
    formData.append("file", xlsxFile);
    formData.append("image", imageData);

    try {
      const { data } = await axios.post("/api/import", formData);
      form.setFieldsValue({ name: data.name, category: data.category });
      setComponents(data.components);
    } catch (error) {
      message.error("Failed to import product");
    }
  };

  const columns = [
    { title: "Component Name", dataIndex: "name", key: "name" },
    { title: "Material", dataIndex: "material", key: "material" },
    {
      title: "Material Category",
      dataIndex: "materialCategory",
      key: "materialCategory",
    },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    { title: "Total MCF", dataIndex: "totalMCF", key: "totalMCF" },
  ];

  return (
    <Layout>
    
    <Header>
      <h1>Help Page</h1>
      </Header>

    <Content>
    <Form form={form} layout="vertical">
      <Form.Item name="name" label="Product Name">
        <Input />
      </Form.Item>
      <Form.Item name="category" label="Product Category">
        <Select>{/* Options loaded from state or props */}</Select>
      </Form.Item>
      <Dragger onDrop={onDrop} accept=".zip">
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">
          Click or drag file to this area to upload
        </p>
      </Dragger>
      <Table dataSource={components} columns={columns} rowKey="id" />
      <Form.Item>
        <Button type="primary" htmlType="submit">
          Save Product
        </Button>
      </Form.Item>
    </Form>

   
    </Content>
    </Layout>
  );
}

export default ProductImportPage;
