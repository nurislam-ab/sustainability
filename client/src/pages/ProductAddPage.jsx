import React, { useState, useEffect } from "react";
import {
  Form,
  Input,
  InputNumber,
  Button,
  message,
  Select,
  Switch,
  Upload,
  Modal,
  Layout,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const { Option } = Select;
const { Header, Content } = Layout;
const ProductAddPage = () => {
  const [form] = Form.useForm();
  const [categories, setCategories] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [isLowestHierarchy, setIsLowestHierarchy] = useState(false);
  const [fileList, setFileList] = useState([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
    fetchMaterials();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3001/api/product-categories"
      );
      setCategories(response.data);
    } catch (error) {
      message.error("Failed to fetch categories");
    }
  };

  const fetchMaterials = async () => {
    try {
      const response = await axios.get("http://localhost:3001/api/materials");
      setMaterials(response.data);
    } catch (error) {
      message.error("Failed to fetch materials");
    }
  };

  const handleAddProduct = async (values) => {
    const formData = new FormData();

    console.log("is_lowest_hierarchy:", isLowestHierarchy);
    values.is_lowest_hierarchy = isLowestHierarchy ? 1 : 0;
    console.log("is_lowest_hierarchy:", isLowestHierarchy);

    Object.keys(values).forEach((key) => {
      formData.append(key, values[key]);
    });

    if (fileList.length > 0) {
      formData.append("image", fileList[0].originFileObj);
    }

    console.log("formData", formData);
    try {
      const response = await axios.post(
        "http://localhost:3001/api/products",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      message.success("Product added successfully");
      navigate(`/products/${response.data.id}`);
    } catch (error) {
      message.error("Failed to add product");
    }
  };

  const handleIsLowestHierarchyChange = (checked) => {
    setIsLowestHierarchy(checked);
    form.setFieldsValue({ is_lowest_hierarchy: checked ? 1 : 0 });
  };

  const handlePreview = (file) => {
    setPreviewImage(file.url || file.preview);
    setPreviewVisible(true);
  };

  const handleChange = ({ fileList }) => setFileList(fileList);

  const uploadButton = (
    <div>
      <UploadOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  );

  return (
    <Layout>
      <Header>
        <h1>Add Product</h1>
      </Header>
      <Content>
    <div>
      <Form form={form} layout="vertical" onFinish={handleAddProduct}>
        <Form.Item
          name="name"
          label="Product Name"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="category_id"
          label="Product Category"
          rules={[{ required: true }]}
        >
          <Select
            showSearch
            placeholder="Select a category"
            optionFilterProp="children"
          >
            {categories.map((category) => (
              <Option key={category.id} value={category.id}>
                {category.name}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="weight" label="Weight" rules={[{ required: true }]}>
          <InputNumber />
        </Form.Item>
        <Form.Item
          name="quantity"
          label="Quantity"
          rules={[{ required: true }]}
        >
          <InputNumber />
        </Form.Item>
        <Form.Item
          name="total_quantity_mcf"
          label="Total Quantity MCF"
          rules={[{ required: true }]}
        >
          <InputNumber />
        </Form.Item>
        <Form.Item
          name="is_lowest_hierarchy"
          label="Is Lowest Hierarchy"
          valuePropName="checked"
        >
          <Switch onChange={handleIsLowestHierarchyChange} />
        </Form.Item>
        {isLowestHierarchy && (
          <Form.Item
            name="material_id"
            label="Material ID"
            rules={[{ required: true }]}
          >
            <Select
              showSearch
              placeholder="Select a material"
              optionFilterProp="children"
            >
              {materials.map((material) => (
                <Option key={material.id} value={material.id}>
                  {material.name}
                </Option>
              ))}
            </Select>
          </Form.Item>
        )}
        <Form.Item name="image" label="Product Image">
          <Upload
            listType="picture-card"
            fileList={fileList}
            onPreview={handlePreview}
            onChange={handleChange}
            beforeUpload={() => false}
          >
            {fileList.length >= 1 ? null : uploadButton}
          </Upload>
          <Modal
            visible={previewVisible}
            footer={null}
            onCancel={() => setPreviewVisible(false)}
          >
            <img alt="preview" style={{ width: "100%" }} src={previewImage} />
          </Modal>
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Save Product
          </Button>
        </Form.Item>
      </Form>
    </div>
    </Content>
    </Layout>
  );
};

export default ProductAddPage;
