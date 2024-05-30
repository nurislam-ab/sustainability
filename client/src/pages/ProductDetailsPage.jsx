import React, { useState, useEffect } from "react";
import { Tabs, Form, Input, InputNumber, Switch, message, Button } from "antd";
import axios from "axios";
import { useParams } from "react-router-dom";
import ComponentManager from "../components/ComponentManager";

const { TabPane } = Tabs;

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [isChanged, setIsChanged] = useState(false); // Track changes

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3001/api/products/${id}`
      );
      setProduct(response.data);
    } catch (error) {
      message.error("Failed to fetch product details");
    }
  };

  const handleGlobalSave = async () => {
    try {
      // Here you can include the logic to handle saving product details if needed
      setIsChanged(false);
      message.success("Product and components saved successfully");
    } catch (error) {
      message.error("Failed to save product and components");
    }
  };

  return (
    <div>
      <Tabs defaultActiveKey="1">
        <TabPane tab="Product Details" key="1">
          <Form layout="vertical">
            <Form.Item label="Product Name">
              <Input value={product.name} disabled />
            </Form.Item>
            <Form.Item label="Product Category">
              <Input value={product.productCategory?.name ?? "No category"} disabled />
            </Form.Item>
            <Form.Item label="Weight">
              <InputNumber value={product.weight} disabled />
            </Form.Item>
            <Form.Item label="Quantity">
              <InputNumber value={product.quantity} disabled />
            </Form.Item>
            <Form.Item label="Total Quantity MCF">
              <InputNumber value={product.total_quantity_mcf} disabled />
            </Form.Item>
            <Form.Item label="Is Lowest Hierarchy">
              <Switch checked={product.is_lowest_hierarchy} disabled />
            </Form.Item>
            {product.is_lowest_hierarchy && (
              <Form.Item label="Material">
                <Input value={product.material_name} disabled />
              </Form.Item>
            )}
          </Form>
        </TabPane>
        <TabPane tab="Manage Components" key="2">
          <ComponentManager productId={id} setIsChanged={setIsChanged} />
          {isChanged && (
            <Button
              type="primary"
              onClick={handleGlobalSave}
              style={{ marginTop: "10px" }}
            >
              Save All Components
            </Button>
          )}
        </TabPane>
      </Tabs>
    </div>
  );
};

export default ProductDetailsPage;
