import React from 'react';
import Plot from 'react-plotly.js';

const WaterfallChart = ({ originalData, adjustedData }) => {
  // Calculate differences and percentage changes
  const differenceData = originalData.map((data, index) => {
    const difference = adjustedData[index].y - data.y;
    const percentageChange = ((difference / data.y) * 100).toFixed(2);
    return {
      name: data.name,
      y: difference,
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

  const differenceTrace = {
    x: differenceData.map(data => data.name),
    y: differenceData.map(data => data.y),
    name: 'Difference',
    type: 'bar',
    marker: {
      color: differenceData.map(data => (data.y < 0 ? 'green' : 'red')),
    },
  };

  const data = [originalTrace, differenceTrace];

  const layout = {
    barmode: 'stack',
    title: 'Waterfall Chart',
    xaxis: {
      title: 'Names',
    },
    yaxis: {
      title: 'Values',
    },
    annotations: differenceData.map((data, index) => ({
      x: data.name,
      y: originalData[index].y + data.y,
      text: `${data.percentageChange}%`,
      showarrow: false,
      font: {
        color: 'white',
        size: 12, // Keeping the font size consistent
      },
    })),
  };

  return (
    <Plot
      data={data}
      layout={layout}
    />
  );
};

export default WaterfallChart;
