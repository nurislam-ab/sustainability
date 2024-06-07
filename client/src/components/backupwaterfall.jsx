import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import HighchartsMore from 'highcharts/highcharts-more';
import HighchartsPatternFill from 'highcharts/modules/pattern-fill';

// Initialize the Highcharts modules
HighchartsMore(Highcharts);
HighchartsPatternFill(Highcharts);

const WaterfallChart = ({ originalData, adjustedData }) => {
    // Adjusted data should reflect the actual value, but we will stack it with original data
    const adjustedStackedData = adjustedData.map((data, index) => {
        return {
            y: data.y,
            isSum: data.isSum,
            color: {
                pattern: {
                    color: '#3FFF33',
                    width: 20,
                    height: 20,
                    opacity: 0.6,
                    path: {
                        d: 'M 0 20 L 20 0 M -2 2 L 2 -2 M 18 22 L 22 18',
                        strokeWidth: 4
                    }
                }
            }
        };
    });

    const options = {
        colors: ['#002766', '#3FFF33'],
        chart: {
            type: 'waterfall'
        },
        title: {
            text: 'CO2e Emission per material (in group)'
        },
        tooltip: {
            shared: true
        },
        xAxis: {
            categories: originalData.map(data => data.name),
            title: {
                text: 'Material'
            }
        },
        yAxis: {
            title: {
                text: 'kg CO2'
            }
        },
        plotOptions: {
            series: {
                stacking: 'overlap',
                lineWidth: 1
            }
        },
        series: [{
            name: 'Original',
            zIndex: 0,
            data: originalData.map(data => ({
                y: data.y,
                isSum: data.isSum,
                color: '#002766'
            }))
        }, {
            name: 'Adjusted',
            zIndex: 1,
            data: adjustedStackedData,
            pointPadding: 0,
            pointPlacement: 0
        }]
    };

    return (
        <HighchartsReact
            highcharts={Highcharts}
            options={options}
        />
    );
};

export default WaterfallChart;
