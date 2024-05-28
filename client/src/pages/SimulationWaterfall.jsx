import React from 'react';
import Plot from 'react-plotly.js';

const data = [
  { name: 'Motor', MCF: 500, altMCF: 450 },
  { name: 'Gears', MCF: 400, altMCF: 380 },
  { name: 'Body', MCF: 2000, altMCF: 1800 },
  { name: 'Wheel', MCF: 1500, altMCF: 1400 },
  { name: 'Spare Wheel', MCF: 300, altMCF: 250 },
];

const WaterfallChart = () => {
  return (
    <div>
      <h2>MCF Waterfall Chart</h2>
      <Plot
        data={[
          {
            type: 'waterfall',
            x: [
              data.map(item => item.name),
              Array(data.length).fill('MCF'),
            ],
            measure: [
              'absolute',
              ...Array(data.length - 1).fill('relative'),
              'total'
            ],
            y: [
              data[0].MCF,
              ...data.slice(1).map(item => item.MCF),
              null
            ],
            base: 0,
            name: 'MCF',
            connector: { line: { color: 'rgb(63, 63, 63)' } },
            increasing: { marker: { color: 'green' } },
            decreasing: { marker: { color: 'red' } },
            totals: { marker: { color: 'blue' } },
          },
          {
            type: 'waterfall',
            x: [
              data.map(item => item.name),
              Array(data.length).fill('Alt MCF'),
            ],
            measure: [
              'absolute',
              ...Array(data.length - 1).fill('relative'),
              'total'
            ],
            y: [
              data[0].altMCF,
              ...data.slice(1).map(item => item.altMCF),
              null
            ],
            base: 0,
            name: 'Alt MCF',
            connector: { line: { color: 'rgb(63, 63, 63)' } },
            increasing: { marker: { color: 'green' } },
            decreasing: { marker: { color: 'red' } },
            totals: { marker: { color: 'blue' } },
          }
        ]}
        layout={{
          title: 'MCF Waterfall Chart',
          waterfallgap: 0.5,
          xaxis: {
            title: 'Materials',
            tickfont: { size: 16 },
            ticks: 'outside',
            categoryorder: 'total descending',
          },
          yaxis: { title: 'MCF Value' },
          barmode: 'stack'
        }}
        config={{ responsive: true }}
      />
    </div>
  );
};

export default WaterfallChart;