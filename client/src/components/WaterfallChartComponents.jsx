/**
 * WaterfallChartComponents.jsx
 * 
 * This file defines the WaterfallChartComponents component which renders a waterfall chart
 * showing CO₂e emissions per component, with adjustments visualized for each component.
 */

import React from "react";
import { Card } from "antd";
import {
  BarChart,
  Label,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
  ResponsiveContainer,
} from "recharts";

/**
 * processData
 * 
 * Processes the original and adjusted data to calculate the necessary values for the waterfall chart.
 * 
 * @param {Array} originalData - The original data array.
 * @param {Array} adjustedData - The adjusted data array.
 * @returns {Array} The processed data array.
 */
const processData = (originalData, adjustedData) => {
  let cumulativeAdjusted = 0;

  return originalData.map((entry, index) => {
    const adjustedEntry =
      adjustedData.find((adj) => adj.name === entry.name) || {};
    const adjustment = adjustedEntry.y - entry.y;
    const percentageChange =
      entry.y !== 0 ? ((adjustedEntry.y - entry.y) / entry.y) * 100 : 0;
    const adjustedY = adjustedEntry.y || entry.y;

    if (entry.isSum) {
      return {
        name: entry.name,
        uv: entry.y,
        pv: 0,
        adjustment,
        isSum: true,
        percentageChange,
        original: entry.y,
        adjusted: adjustedY,
      };
    } else {
      const prevCumulativeAdjusted = cumulativeAdjusted;
      cumulativeAdjusted += adjustedY;

      return {
        name: entry.name,
        uv: entry.y,
        pv: prevCumulativeAdjusted,
        adjustment,
        adjustmentPv: prevCumulativeAdjusted,
        percentageChange,
        original: entry.y,
        adjusted: adjustedY,
      };
    }
  });
};

/**
 * CustomTooltip
 * 
 * Renders a custom tooltip for the chart, showing the original and adjusted CO₂e emissions.
 * 
 * @param {Object} props - The component props.
 * @param {boolean} props.active - Whether the tooltip is active.
 * @param {Array} props.payload - The data payload for the tooltip.
 * @param {string} props.label - The label for the tooltip.
 * @returns {JSX.Element|null} The custom tooltip element or null if not active.
 */
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const original = payload.find((item) => item.dataKey === "uv")?.payload
      .original;
    const adjusted = payload.find((item) => item.dataKey === "adjustment")
      ?.payload.adjusted;

    return (
      <div
        className="custom-tooltip"
        style={{
          backgroundColor: "#fff",
          padding: "10px",
          border: "1px solid #ccc",
        }}
      >
        <p className="label">{`Name: ${label}`}</p>
        <p className="intro">{`Original: ${original.toFixed(2)} kg CO₂e`}</p>
        <p className="desc">{`Adjusted: ${adjusted.toFixed(2)} kg CO₂e`}</p>
      </div>
    );
  }

  return null;
};

/**
 * WaterfallChartComponents
 * 
 * Renders a waterfall chart showing CO₂e emissions per component, with adjustments visualized.
 * 
 * @param {Object} props - The component props.
 * @param {Array} props.originalData - The original data array.
 * @param {Array} props.adjustedData - The adjusted data array.
 * @returns {JSX.Element} The WaterfallChartComponents component.
 */
const WaterfallChartComponents = ({ originalData, adjustedData }) => {
  const data = processData(originalData, adjustedData);

  return (
    <div>
      <Card style={{ marginBottom: 10 }}>
        <h1>CO₂e Emission per Component</h1>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={data}
            margin={{ top: 50, right: 20, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }}>
              <Label value="Components" offset={0} position="insideBottom" />
              {data.map((entry, index) => (
                <text
                  key={`tick-${index}`}
                  x={entry.x}
                  y={entry.y}
                  textAnchor="middle"
                  dy={16}
                >
                  <tspan
                    x="0"
                    dy="1.2em"
                    style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}
                  >
                    {entry.name}
                  </tspan>
                </text>
              ))}
            </XAxis>
            <YAxis>
              <Label value="kg CO₂e" angle={-90} position="insideLeft" />
            </YAxis>
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="pv" stackId="a" fill="transparent" />
            <Bar dataKey="uv" stackId="a">
              {data.map((item, index) => (
                <Cell
                  key={index}
                  fill={item.name === "Total" ? "#589BD3" : "#4172C2"} // Different color for Total bar
                /> // Dark blue for original data, gold for Total
              ))}
            </Bar>
            <Bar dataKey="adjustment" stackId="a">
              {data.map((item, index) => {
                if (item.adjustment < 0) {
                  return <Cell key={index} fill="#228B22" />; // Green for negative adjustments
                }
                if (item.adjustment > 0) {
                  return <Cell key={index} fill="#B22222" />; // Red for positive adjustments
                }
                return <Cell key={index} fill="transparent" />; // Transparent if no adjustment
              })}
              <LabelList
                dataKey="percentageChange"
                position="top"
                content={({ x, y, value, index }) => {
                  if (value === 0) return null;
                  const fillColor = value > 0 ? "#B22222" : "#228B22";
                  const formattedValue =
                    value > 0
                      ? `+${value.toFixed(2)}%`
                      : `${value.toFixed(2)}%`;
                  // Calculate the total height of the stacked bars
                  const totalHeight =
                    Math.abs(data[index].pv) +
                    Math.abs(data[index].uv) +
                    Math.abs(data[index].adjustment);

                  return (
                    <text
                      x={x + 30}
                      y={70} // Adjust y to position above the top of the graph
                      fill={fillColor}
                      fontSize={14}
                      textAnchor="middle"
                      fontWeight="bold" // To ensure it stands out
                    >
                      {formattedValue}
                    </text>
                  );
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};

export default WaterfallChartComponents;
