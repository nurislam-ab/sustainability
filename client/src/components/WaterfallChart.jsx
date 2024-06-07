import React from 'react';
import Plot from 'react-plotly.js';

const WaterfallChart = () => {
  const xData = ["Product Revenue", "Services Revenue", "Total Revenue"];

  const yDataOriginal = [430, 260, 690];
  const yDataAdjusted = [460, -100, 760];

  const data = [
    {
      type: "waterfall",
      x: xData,
      measure: ["relative", "relative", "total"],
      y: yDataOriginal,
      textposition: "outside",
      decreasing: { marker: { color: "rgba(55,128,191,0.7)" } },
      increasing: { marker: { color: "rgba(55,128,191,0.7)" } },
      totals: {
        marker: { color: "rgba(55,128,191,1.0)" },
        text: ["", "", "$690K"],
        textposition: "outside"
      },
      connector: {
        line: {
          color: "rgba(63,63,63,0.7)"
        }
      },
      name: "Original",
    },
    {
      type: "waterfall",
      x: xData,
      measure: ["relative", "relative", "total"],
      y: yDataAdjusted,
      textposition: "outside",
      decreasing: { marker: { color: "rgba(50,171,96,0.7)" } },
      increasing: { marker: { color: "rgba(50,171,96,0.7)" } },
      totals: {
        marker: { color: "rgba(50,171,96,1.0)" },
        text: ["", "", "$760K"],
        textposition: "outside"
      },
      connector: {
        line: {
          color: "rgba(63,63,63,0.7)"
        }
      },
      name: "Adjusted",
      base: yDataOriginal, // Set the base of the adjusted bar to the original bar
    }
  ];

  const layout = {
    title: "Annual Profit 2015",
    barmode: "relative",
    paper_bgcolor: 'rgba(245,246,249,1)',
    plot_bgcolor: 'rgba(245,246,249,1)',
    width: 600,
    height: 600,
    showlegend: true,
  };

  return <Plot data={data} layout={layout} />;
};

export default WaterfallChart;
