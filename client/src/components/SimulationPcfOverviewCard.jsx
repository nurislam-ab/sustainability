import React, { useState, useEffect } from "react";
import {
  Select,
  Button,
  Card,
  Table,
  Typography,
  message,
  Radio,
  Col,
  Row,
} from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";

const { Option } = Select;
const { Title, Text } = Typography;

const SimulationPcfOverviewCard = ({ product, selectedComponents }) => {
  const [components, setComponents] = useState(selectedComponents);
  const [selectedProduct, setSelectedProduct] = useState(product);

  useEffect(() => {
    // Uncomment these functions and use them once the API is ready
    // fetchComponentData();
    // fetchMaterialData();
  }, []);

  const calculatePCF = () => {
    return components.reduce(
      (total, comp) => total + (comp.mcf * comp.quantity || 1),
      0
    );
  };

  return (
    <Card title={selectedProduct.name} style={{ marginBottom: 20 }}>
      <Title level={4}>Overview</Title>
      <p>Product Carbon Footprint: {calculatePCF()} kg CO₂e</p>
      <p>
        Product Carbon Footprint per kg:{" "}
        {(calculatePCF() / selectedProduct.weight).toFixed(2)} kg CO₂e
      </p>
    </Card>
  );
};

export default SimulationPcfOverviewCard;
