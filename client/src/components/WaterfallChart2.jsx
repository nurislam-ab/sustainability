import React from 'react';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

// Helper function to process the data
const processData = (originalData, adjustedData) => {
  let cumulativeOriginal = 0;
  let cumulativeAdjusted = 0;

  return originalData.map((entry, index) => {
    const adjustedEntry = adjustedData.find(adj => adj.name === entry.name) || {};
    const adjustment = adjustedEntry.y - entry.y;

    if (entry.isSum) {
      return {
        name: entry.name,
        uv: entry.y,
        pv: 0,
        adjustment,
        isSum: true
      };
    } else {
      const prevCumulativeOriginal = cumulativeOriginal;
      const prevCumulativeAdjusted = cumulativeAdjusted;
      cumulativeOriginal += entry.y;
      cumulativeAdjusted += adjustedEntry.y || entry.y;
      
      return {
        name: entry.name,
        uv: entry.y,
        pv: prevCumulativeOriginal,
        adjustment,
        adjustmentPv: prevCumulativeAdjusted
      };
    }
  });
};

const WaterfallChart = ({ originalData, adjustedData }) => {
  const data = processData(originalData, adjustedData);

  return (
    <BarChart
      width={650}
      height={300}
      data={data}
      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="pv" stackId="a" fill="transparent" />
      <Bar dataKey="uv" stackId="a">
        {data.map((item, index) => (
          <Cell key={index} fill="#00008B" /> // Dark blue for original data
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
      </Bar>
    </BarChart>
  );
};

export default WaterfallChart;
