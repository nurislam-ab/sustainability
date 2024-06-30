import React from 'react';
import { Card } from 'antd';
import { BarChart, Label, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, LabelList, ResponsiveContainer } from 'recharts';

const processData = (originalData, adjustedData) => {
  let cumulativeAdjusted = 0;

  return originalData.map((entry, index) => {
    const adjustedEntry = adjustedData.find(adj => adj.name === entry.name) || {};
    const adjustment = adjustedEntry.y - entry.y;
    const percentageChange = entry.y !== 0 ? ((adjustedEntry.y - entry.y) / entry.y) * 100 : 0;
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
        adjusted: adjustedY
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
        adjusted: adjustedY
      };
    }
  });
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const original = payload.find(item => item.dataKey === 'uv')?.payload.original;
    const adjusted = payload.find(item => item.dataKey === 'adjustment')?.payload.adjusted;

    return (
      <div className="custom-tooltip" style={{ backgroundColor: '#fff', padding: '10px', border: '1px solid #ccc' }}>
        <p className="label">{`Name: ${label}`}</p>
        <p className="intro">{`Original: ${original.toFixed(2)} kg CO₂e`}</p>
        <p className="desc">{`Adjusted: ${adjusted.toFixed(2)} kg CO₂e`}</p>
      </div>
    );
  }

  return null;
};

const WaterfallChartComponents = ({ originalData, adjustedData }) => {
  const data = processData(originalData, adjustedData);

  return (
    <div>
      <Card style={{ marginBottom: 20 }}>
        <h1>CO₂e Emission per Component</h1>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={data}
            margin={{ top: 50, right: 50, left: 50, bottom: 50 }}
          >
            <defs>
              <pattern id="diagonalHatchGreen" patternUnits="userSpaceOnUse" width="10" height="12">
                <rect width="10" height="12" style={{ fill: "white" }} />
                <path d="M0,0 L50,50" style={{ stroke: '#228B22', strokeWidth: 2 }} />
              </pattern>
            </defs>
            <defs>
              <pattern id="diagonalHatchRed" patternUnits="userSpaceOnUse" width="10" height="12">
                <rect width="10" height="12" style={{ fill: "white" }} />
                <path d="M0,0 L50,50" style={{ stroke: '#B22222', strokeWidth: 2, fill: "blue" }} />
              </pattern>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }}>
              <Label value="Materials" offset={0} position="insideBottom" />
              {data.map((entry, index) => (
                <text key={`tick-${index}`} x={entry.x} y={entry.y} textAnchor="middle" dy={16}>
                  <tspan x="0" dy="1.2em" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{entry.name}</tspan>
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
                  fill={item.name === 'Total' ? '#589BD3' : '#4172C2'} // Different color for Total bar
                /> // Dark blue for original data, gold for Total
              ))}
            </Bar>
            <Bar dataKey="adjustment" stackId="a">
              {data.map((item, index) => {
                if (item.adjustment < 0) {
                  return <Cell key={index} fill="url(#diagonalHatchGreen)" />; // Green for negative adjustments
                }
                if (item.adjustment > 0) {
                  return <Cell key={index} fill="url(#diagonalHatchRed)" />; // Red for positive adjustments
                }
                return <Cell key={index} fill="transparent" />; // Transparent if no adjustment
              })}
              <LabelList
                dataKey="percentageChange"
                position="top"
                content={({ x, y, value }) => {
                  if (value === 0) return null;
                  const fillColor = value > 0 ? '#B22222' : '#228B22';
                  const formattedValue = value > 0 ? `+${value.toFixed(2)}%` : `${value.toFixed(2)}%`;
                  return (
                    <text
                      x={x}
                      y={y}
                      dy="-10%" // Adjusted for better positioning
                      dx="8%" // Adjusted for better positioning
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
