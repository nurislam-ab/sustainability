import React, { useEffect, useState } from "react";
import { Card, Typography } from "antd";
import '../css/SimulationPage.css';

const { Title } = Typography;

const SimulationPcfOverviewCard = ({ product, totalMCF, isAdjusted, originalMCFPerKg }) => {
  const [selectedProduct, setSelectedProduct] = useState(product);

  useEffect(() => {
    setSelectedProduct(product);
  }, [product]);

  const calculatePCFPerKg = (totalMCF) => {
    return (totalMCF / selectedProduct.weight).toFixed(2);
  };

  const pcfPerKg = calculatePCFPerKg(totalMCF);
  const isIncreased = isAdjusted && pcfPerKg > originalMCFPerKg;

  return (
    <Card style={{ marginBottom: 20 }}>
      <Title level={4}>Overview</Title>
      <p className={isAdjusted ? (isIncreased ? 'mcf-increased' : 'mcf-decreased') : ''}>
        Product Carbon Footprint: {totalMCF.toFixed(2)} kg CO₂e
      </p>
      <p className={isAdjusted ? (isIncreased ? 'mcf-increased' : 'mcf-decreased') : ''}>
        Product Carbon Footprint per kg: {pcfPerKg} kg CO₂e
      </p>
    </Card>
  );
};

export default SimulationPcfOverviewCard;
