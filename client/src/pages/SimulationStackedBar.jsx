import React from 'react';
import Plot from 'react-plotly.js';

const data = [
  { name: 'Motor', MCF: 500, altMCF: 450 },
  { name: 'Gears', MCF: 400, altMCF: 380 },
  { name: 'Body', MCF: 2000, altMCF: 1800 },
  { name: 'Wheel', MCF: 1500, altMCF: 1400 },
  { name: 'Spare Wheel', MCF: 300, altMCF: 250 },
];

const StackedBarChart = () => {
  return (
    <div>
      <h2>MCF Stacked Bar Chart</h2>
      <Plot
        data={[
          {
            type: 'bar',
            x: data.map(item => item.name),
            y: data.map(item => item.MCF),
            name: 'MCF',
            marker: { color: '#8884d8' },
          },
          {
            type: 'bar',
            x: data.map(item => item.name),
            y: data.map(item => item.altMCF - item.MCF),
            name: 'Alt MCF',
            marker: { color: '#82ca9d' },
          },
        ]}
        layout={{
          title: 'MCF Stacked Bar Chart',
          barmode: 'stack',
          xaxis: {
            title: 'Materials',
            tickfont: { size: 16 },
            ticks: 'outside',
          },
          yaxis: { title: 'MCF Value' },
        }}
        config={{ responsive: true }}
      />
    </div>
  );
};

export default StackedBarChart;