import React, { useEffect, useState } from "react";
import { Card, Typography } from "antd";
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";

const { Title } = Typography;

const SimulationPcfOverviewCard = ({
  product,
  totalMCF,
  isAdjusted,
  originalTotalMCF,
  weight,
}) => {
  const [selectedProduct, setSelectedProduct] = useState(product);

  useEffect(() => {
    setSelectedProduct(product);
  }, [product]);

  const calculatePCFPerKg = (totalMCF, weight) => {
    return (totalMCF / weight).toFixed(2);
  };

  const calculatePercentageChange = (newMCF, oldMCF) => {
    return (((newMCF - oldMCF) / oldMCF) * 100).toFixed(2);
  };

  const pcfPerKg = calculatePCFPerKg(totalMCF, weight);
  const isIncreased = isAdjusted && totalMCF > originalTotalMCF;
  const isDecreased = isAdjusted && totalMCF < originalTotalMCF;
  const percentageChange = isAdjusted
    ? calculatePercentageChange(totalMCF, originalTotalMCF)
    : 0;

  const pcfClassName = isIncreased
    ? "mcf-increased"
    : isDecreased
    ? "mcf-decreased"
    : "";
  const pcfPerKgClassName = isIncreased
    ? "mcf-increased"
    : isDecreased
    ? "mcf-decreased"
    : "";
  const arrowIcon = isIncreased ? (
    <ArrowUpOutlined />
  ) : isDecreased ? (
    <ArrowDownOutlined />
  ) : (
    ""
  );

  return (
    <Card style={{ marginBottom: 16 }}>
      <Title level={4}>Overview</Title>
      <div>
        <span>Product Carbon Footprint: </span>
        <span className={isAdjusted ? pcfClassName : ""}>
          {totalMCF.toFixed(2)} kg CO₂e
        </span>
        {isAdjusted && (
          <span
            className={isIncreased || isDecreased ? pcfClassName : ""}
            style={{ marginLeft: "10px" }}
          >
            {percentageChange === "0.00" ? "0%" : `${percentageChange}%`}{" "}
            {arrowIcon}
          </span>
        )}
      </div>
      <div>
        <span>Product Carbon Footprint per kg: </span>
        <span className={isAdjusted ? pcfPerKgClassName : ""}>
          {pcfPerKg} kg CO₂e
        </span>
        {isAdjusted && (
          <span
            className={isIncreased || isDecreased ? pcfPerKgClassName : ""}
            style={{ marginLeft: "10px" }}
          >
            {percentageChange === "0.00" ? "0%" : `${percentageChange}%`}{" "}
            {arrowIcon}
          </span>
        )}
      </div>
    </Card>
  );
};

export default SimulationPcfOverviewCard;
