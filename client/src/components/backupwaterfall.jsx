import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import HighchartsMore from 'highcharts/highcharts-more';
import HighchartsPatternFill from 'highcharts/modules/pattern-fill';

// Initialize the Highcharts modules
HighchartsMore(Highcharts);
HighchartsPatternFill(Highcharts);

const WaterfallChart = (origianlData, adjustedData) => {
    // Configuration options for the chart
    const options = {
        // Color schemes for the chart elements
        colors: ['#3FFF33', '#002766'],
        
        // Chart type and settings
        chart: {
            type: 'waterfall' // Sets the chart type to Waterfall
        },
        
        // Chart title
        title: {
            text: 'CO2e Emission per material (in group)' // Sets the chart title
        },
        
        // Tooltip settings
        tooltip: {
            shared: true // Tooltips are displayed for all data points simultaneously
        },
        
        // Settings for the X-axis
        xAxis: {
            // Categories for the X-axis
            categories: [
                "Erregersystem",
                "G-AlSi10Mg",
                "1.3505",
                "1.0715",
                "Membranspeicher",
                "1.0726",
                "ETG100",
                "Sonstiges",
                "Gesamt"
            ],
            // Title for the X-axis
            title: {
                text: 'Werkstoff (-gruppen)' // Sets the title of the X-axis
            }
        },
        
        // Settings for the Y-axis
        yAxis: {
            // Title for the Y-axis
            title: {
                text: 'kg CO2' // Sets the title of the Y-axis
            }
        },
        
        // Chart options for the series
        plotOptions: {
            series: {
                stacking: 'normal', // Elements are overlapped
                lineWidth: 1 // Sets the line width to 1
            }
        },
        
        // Data series in the chart
        series: [{
            zIndex: 1, // Z-index of the series for overlapping
            // Colors and patterns for the "upColor" bars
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
            // Data points for the first series
            data: [
                34.44, 
                18.23, 
                13.23, 
                9.00, 
                6.73, 
                4.63, 
                4.35, 
                18.80, 
                {
                    isSum: true, // Marks this point as a total sum
                    y: 114.74,
                    // Colors and patterns for the total sum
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
                }
            ]
        }, {
            zIndex: 0, // Z-index of the series for overlapping
            // Colors and patterns for the second series
            upColor: '#002766',
            // Data points for the second series
            data: [
                34.44, 
                12.7, 
                5.3, 
                3.6, 
                1.9, 
                5.33, 
                2.1, 
                4.35, 
                {
                    isSum: true, // Marks this point as a total sum
                    y: 89.9,
                    color: '#002766' // Color of the total sum
                }
            ],
            // Padding and placement of the points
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
