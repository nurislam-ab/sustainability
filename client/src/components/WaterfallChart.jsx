import React from 'react';
import Plot from 'react-plotly.js';
import { Layout, Row, Col, Card, Button, Tree } from 'antd';

const WaterfallChart = ({ originalData, adjustedData }) => {
  // Calculate percentage changes
  const percentageChanges = originalData.map((data, index) => {
    const difference = adjustedData[index].y - data.y;
    const percentageChange = ((difference / data.y) * 100).toFixed(2);
    return {
      name: data.name,
      percentageChange,
    };
  });

  const originalTrace = {
    x: originalData.map(data => data.name),
    y: originalData.map(data => data.y),
    name: 'Original Data',
    type: 'bar',
    marker: { color: 'blue' },
  };

  const adjustedTrace = {
    x: adjustedData.map(data => data.name),
    y: adjustedData.map(data => data.y),
    name: 'Adjusted Data',
    type: 'bar',
    marker: { color: 'orange' },
  };

  const data = [originalTrace, adjustedTrace];

  const annotations = adjustedData.map((data, index) => ({
    x: data.name,
    y: data.y,
    text: `${percentageChanges[index].percentageChange}%`,
    showarrow: true,
    xanchor: 'center',
    yanchor: 'bottom',
    
    font: {
      color: data.y < originalData[index].y ? 'green' : 'red',
      size: 12,
    },
  }));

  const layout = {
    barmode: 'group', // Group the bars instead of stacking them
    title: 'Waterfall Chart',
    xaxis: {
      title: 'Names',
    },
    yaxis: {
      title: 'Values',
    },
    annotations: annotations,
  };

  return (
    <div style={{ display: "flex", justifyContent: "space-around"}}>
    <Card style={{ marginBottom: 20 }}>
    <Plot
      data={data}
      layout={layout}
    />
    </Card>
    </div>
  );
};

export default WaterfallChart;
