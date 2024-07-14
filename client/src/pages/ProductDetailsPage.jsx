import React, { useState, useEffect } from "react";
import {
  Tabs,
  Form,
  Input,
  InputNumber,
  Switch,
  message,
  Button,
  Tree,
} from "antd";
import { api } from "../utils/api";
import { useParams } from "react-router-dom";

import {
  fetchProductComponents,
  parseTreeData,
} from "../utils/SimulationUtils";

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
      const response = await api.get(`/products/${id}`);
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

  const [components, setComponents] = useState([]); // Components of the product
  const [expandedKeys, setExpandedKeys] = useState([]); // Keys of the expanded tree nodes

  // Fetch product components when the product ID changes
  useEffect(() => {
    fetchProductComponents(product.id, setComponents);
  }, [product.id]);

  // Handle tree node expand/collapse
  const handleExpand = (keys) => {
    setExpandedKeys(keys);
  };

  // Prepare data for the left tree (original components)
  const treeDataLeft = components.map((node) =>
    parseTreeData(node, true, false, expandedKeys, setExpandedKeys, true)
  );

  return (
    <div>
      <Tabs defaultActiveKey="1">
        <TabPane tab="Product Details" key="1">
          <Form layout="vertical">
            <Form.Item label="Product Name">
              <Input value={product.name} disabled />
            </Form.Item>
            <Form.Item label="Product Category">
              <Input
                value={product.productCategory?.name ?? "No category"}
                disabled
              />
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
          <div className="tree-container">
            <div className="tree-header">
              <div className="header-cell">Part Name</div>
              <div className="header-cell">Quantity</div>
              <div className="header-cell">Total Weight</div>
              <div className="header-cell">Material</div>
              <div className="header-cell">Mcf (kg CO₂e)</div>
              <div className="header-cell">Action</div>
            </div>
            <Tree
              className="tree-table"
              showLine
              switcherIcon={<span />}
              treeData={treeDataLeft}
              expandedKeys={expandedKeys}
              onExpand={handleExpand}
            />
          </div>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default ProductDetailsPage;
