/**
 * SimulationPcfOverviewCard.jsx
 * 
 * This file defines the SimulationPcfOverviewCard component which displays an overview of the
 * Product Carbon Footprint (PCF) including the total PCF and PCF per kg, with indicators for changes.
 */

import React, { useEffect, useState } from "react";
import { Card, Typography } from "antd";
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";

const { Title } = Typography;

/**
 * SimulationPcfOverviewCard
 * 
 * Displays an overview of the Product Carbon Footprint (PCF) including the total PCF and PCF per kg,
 * with indicators for changes.
 * 
 * @param {Object} props - The component props.
 * @param {Object} props.product - The product object.
 * @param {number} props.totalMCF - The total Material Carbon Footprint (MCF).
 * @param {boolean} props.isAdjusted - Flag indicating if the values are adjusted.
 * @param {number} props.originalTotalMCF - The original total MCF.
 * @param {number} props.weight - The total weight of the product.
 * @returns {JSX.Element} The SimulationPcfOverviewCard component.
 */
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

  /**
   * calculatePCFPerKg
   * 
   * Calculates the Product Carbon Footprint (PCF) per kilogram.
   * 
   * @param {number} totalMCF - The total Material Carbon Footprint (MCF).
   * @param {number} weight - The total weight of the product.
   * @returns {string} The PCF per kilogram, rounded to two decimal places.
   */
  const calculatePCFPerKg = (totalMCF, weight) => {
    return (totalMCF / weight).toFixed(2);
  };

  /**
   * calculatePercentageChange
   * 
   * Calculates the percentage change between the new MCF and the old MCF.
   * 
   * @param {number} newMCF - The new Material Carbon Footprint (MCF).
   * @param {number} oldMCF - The old Material Carbon Footprint (MCF).
   * @returns {string} The percentage change, rounded to two decimal places.
   */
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
