import React from 'react';
import Plot from 'react-plotly.js';

const WaterfallChart = ({ originalData, adjustedData }) => {
    // Define the labels for the x-axis
    const xData = ['Erregersystem', 'G-AlSi10Mg', '1.3505', '1.0715', 'Membranspeicher', '1.0726', 'ETG100', 'Sonstiges', 'Gesamt'];

    // Ensure originalData and adjustedData are arrays of the same length
    if (originalData.length !== adjustedData.length) {
        console.error("originalData and adjustedData must be arrays of the same length");
        return null;
    }

    // Calculate the delta for each material
    const deltaData = adjustedData.map((value, index) => value - originalData[index]);

    return (
        <Plot
            data={[
                {
                    x: xData,
                    y: originalData,
                    type: 'bar',
                    name: 'Original Emissions',
                    marker: { color: 'blue' },
                },
                {
                    x: xData,
                    y: deltaData,
                    type: 'bar',
                    name: 'Adjusted Emissions',
                    marker: { color: 'green', pattern: { shape: '/' } },
                    base: originalData,
                }
            ]}
            layout={{
                barmode: 'stack',
                title: 'CO2e Emission per Material (in group)',
                xaxis: { title: 'Werkstoff (-gruppen)' },
                yaxis: { title: 'kg CO2' },
                showlegend: true,
                annotations: xData.map((x, index) => ({
                    x: x,
                    y: originalData[index] + deltaData[index],
                    text: `${adjustedData[index]}`,
                    showarrow: false,
                    font: { color: 'black' }
                }))
            }}
        />
    );
};

export default WaterfallChart;
