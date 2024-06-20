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
  Row,
  Col,
  Typography,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import axios from "axios";
import { useNavigate } from "react-router-dom";


import ModalAddMaterial from "../components/ModalAddMaterial";
import ModalEditMaterial from "../components/ModalEditMaterial";

const { Option } = Select;
const { Title } = Typography;

const ProductAddPage = () => {
  const [form] = Form.useForm();
  const [categories, setCategories] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [isLowestHierarchy, setIsLowestHierarchy] = useState(false);
  const [fileList, setFileList] = useState([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const navigate = useNavigate();

  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);


  const [selectedMaterial, setSelectedMaterial] = useState(null);

  const handleAddMaterial = (newMaterial) => {
    setMaterials([...materials, newMaterial]);
  };

  const handleSaveMaterial = (updatedMaterial) => {
    setMaterials(materials.map(mat => mat.name === updatedMaterial.name ? updatedMaterial : mat));
  };

  const handleDeleteMaterial = (materialToDelete) => {
    setMaterials(materials.filter(mat => mat.name !== materialToDelete.name));
  };

   <div>
      
      <Button type="primary" onClick={() => setAddModalOpen(true)}>Add Mateknknknknknrial</Button>
      <Button type="primary" onClick={() => {
        setSelectedMaterial(materials[0]);
        setEditModalOpen(true);
      }}>Edit hhhhhMaterial</Button>

     
      {/* <ModalAddMaterial 
        isOpen={isAddModalOpen} 
        onClose={() => setAddModalOpen(false)} 
        onAddMaterial={handleAddMaterial}
      /> */}
      {selectedMaterial && (
        <ModalEditMaterial 
          isOpen={isEditModalOpen} 
          onClose={() => setEditModalOpen(false)} 
          material={selectedMaterial} 
          onSaveMaterial={handleSaveMaterial} 
          onDeleteMaterial={handleDeleteMaterial}
        />
      )}
    </div>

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
    values.is_lowest_hierarchy = isLowestHierarchy ? 1 : 0;

    Object.keys(values).forEach((key) => {
      formData.append(key, values[key]);
    });

    if (fileList.length > 0) {
      formData.append("image", fileList[0].originFileObj);
    }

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
    <div>
      <Row justify="center">
        <Col span={16}>
          <div style={{ padding: 24 }}>
            <Title level={2}>Add Product</Title>
            <Form
              form={form}
              layout="vertical"
              onFinish={handleAddProduct}
            >
              <Row gutter={[16, 16]}>
                <Col span={24}>
                  <Form.Item
                    name="name"
                    label="Product Name"
                    rules={[{ required: true, message: 'Please enter the product name' }]}
                  >
                    <Input placeholder="Product name" />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[16, 16]}>
                <Col span={24}>
                  <Form.Item
                    name="category_id"
                    label="Product Category"
                    rules={[{ required: true, message: 'Please select a category' }]}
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
                </Col>
              </Row>
              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Form.Item
                    name="weight"
                    label="Weight"
                    rules={[{ required: true, message: 'Please enter the weight' }]}
                  >
                    <InputNumber placeholder="Weight" style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="quantity"
                    label="Quantity"
                    rules={[{ required: true, message: 'Please enter the quantity' }]}
                  >
                    <InputNumber placeholder="Quantity" style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[16, 16]}>
                <Col span={24}>
                  <Form.Item
                    name="total_quantity_mcf"
                    label="Total Quantity MCF"
                    rules={[{ required: true, message: 'Please enter the total quantity MCF' }]}
                  >
                    <InputNumber placeholder="Total Quantity MCF" style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[16, 16]}>
                <Col span={24}>
                  <Form.Item
                    name="is_lowest_hierarchy"
                    label="Is Lowest Hierarchy"
                    valuePropName="checked"
                  >
                    <Switch onChange={handleIsLowestHierarchyChange} />
                  </Form.Item>
                </Col>
              </Row>
              {isLowestHierarchy && (
                <Row gutter={[16, 16]}>
                  <Col span={24}>
                    <Form.Item
                      name="material_id"
                      label="Material ID"
                      rules={[{ required: true, message: 'Please select a material' }]}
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
                  </Col>
                </Row>
              )}
              <Row gutter={[16, 16]}>
                <Col span={24}>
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
                </Col>
              </Row>
              <Row gutter={[16, 16]}>
                <Col span={24}>
                  <Form.Item>
                    <Button type="primary" htmlType="submit" style={{ float: 'right' }}>
                      Save Product
                    </Button>
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </div>
        </Col>
      </Row>
      <div>
      <Button type="primary" onClick={() => setAddModalOpen(true)}>Add Material</Button>
      <Button type="primary" onClick={() => {
        setSelectedMaterial(materials[0]);
        setEditModalOpen(true);
      }}>Edit Material</Button>

      
      <ModalAddMaterial 
        isOpen={isAddModalOpen} 
        onClose={() => setAddModalOpen(false)} 
        onAddMaterial={handleAddMaterial}
      />
      {selectedMaterial && (
        <ModalEditMaterial 
          isOpen={isEditModalOpen} 
          onClose={() => setEditModalOpen(false)} 
          material={selectedMaterial} 
          onSaveMaterial={handleSaveMaterial} 
          onDeleteMaterial={handleDeleteMaterial}
        />
      )}
    </div>
    </div>
  );
};

export default ProductAddPage;
