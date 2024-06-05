import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import HighchartsMore from 'highcharts/highcharts-more';
import HighchartsPatternFill from 'highcharts/modules/pattern-fill';

// Initialize the Highcharts modules
HighchartsMore(Highcharts);
HighchartsPatternFill(Highcharts);

const WaterfallChart = ({ originalData, adjustedData }) => {
    const options = {
        colors: ['#3FFF33', '#002766'],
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
            zIndex: 1,
            upColor: {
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
            },
            data: originalData.map(data => ({
                y: data.y,
                isSum: data.isSum,
                color: data.isSum ? {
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
                } : undefined
            }))
        }, {
            name: 'Adjusted',
            zIndex: 0,
            upColor: '#002766',
            data: adjustedData.map(data => ({
                y: data.y,
                isSum: data.isSum,
                color: data.isSum ? '#002766' : undefined
            })),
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
