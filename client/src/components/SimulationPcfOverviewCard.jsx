import React, { useEffect, useState } from "react";
import { Card, Typography } from "antd";

const { Title } = Typography;

const SimulationPcfOverviewCard = ({ product, totalMCF, isAdjusted, originalTotalMCF }) => {
  const [selectedProduct, setSelectedProduct] = useState(product);

  useEffect(() => {
    setSelectedProduct(product);
  }, [product]);

  const calculatePCFPerKg = (totalMCF) => {
    return (totalMCF / selectedProduct.weight).toFixed(2);
  };

  const pcfPerKg = calculatePCFPerKg(totalMCF);
  const isIncreased = isAdjusted && totalMCF > originalTotalMCF;
  const isDecreased = isAdjusted && totalMCF < originalTotalMCF;

  const pcfClassName = isIncreased ? 'mcf-increased' : isDecreased ? 'mcf-decreased' : '';
  const pcfPerKgClassName = isIncreased ? 'mcf-increased' : isDecreased ? 'mcf-decreased' : '';

  return (
    <Card style={{ marginBottom: 20 }}>
      <Title level={4}>Overview</Title>
      <p className={isAdjusted ? pcfClassName : ''}>
        Product Carbon Footprint: {totalMCF.toFixed(2)} kg CO₂e
      </p>
      <p className={isAdjusted ? pcfPerKgClassName : ''}>
        Product Carbon Footprint per kg: {pcfPerKg} kg CO₂e
      </p>
    </Card>
  );
};

export default SimulationPcfOverviewCard;
