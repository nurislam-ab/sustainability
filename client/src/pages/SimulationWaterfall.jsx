// // import React from 'react';
// // import Plot from 'react-plotly.js';
// // import jsPDF from 'jspdf';

// // const data = [
// //   { name: 'Motor', MCF: 500, altMCF: 450 },
// //   { name: 'Gears', MCF: 400, altMCF: 380 },
// //   { name: 'Body', MCF: 2000, altMCF: 1800 },
// //   { name: 'Wheel', MCF: 1500, altMCF: 1400 },
// //   { name: 'Spare Wheel', MCF: 300, altMCF: 250 },
// // ];

// // const WaterfallChart = () => {

// //   const exportPDF = () => {
// //     const chartElement = document.getElementById('chart');
// //     if (chartElement) {
// //       const chartDataURL = chartElement.toDataURL();
// //       const pdfWindow = window.open();
// //       pdfWindow.document.write(`<iframe src="${chartDataURL}" frameborder="0" style="border:0; top:0; left:0; bottom:0; right:0; width:100%; height:100%;" allowfullscreen></iframe>`);
// //     } else {
// //       console.error('Chart element not found.');
// //     }
// //   };
  
// //   return (
// //     <div>
// //       <h2>MCF Waterfall Chart</h2>
// //       <Plot
// //         data={[
// //           {
// //             type: 'waterfall',
// //             x: [
// //               data.map(item => item.name),
// //               Array(data.length).fill('MCF'),
// //             ],
// //             measure: [
// //               'absolute',
// //               ...Array(data.length - 1).fill('relative'),
// //               'total'
// //             ],
// //             y: [
// //               data[0].MCF,
// //               ...data.slice(1).map(item => item.MCF),
// //               null
// //             ],
// //             base: 0,
// //             name: 'MCF',
// //             connector: { line: { color: 'rgb(63, 63, 63)' } },
// //             increasing: { marker: { color: 'green' } },
// //             decreasing: { marker: { color: 'red' } },
// //             totals: { marker: { color: 'blue' } },
// //           },
// //           {
// //             type: 'waterfall',
// //             x: [
// //               data.map(item => item.name),
// //               Array(data.length).fill('Alt MCF'),
// //             ],
// //             measure: [
// //               'absolute',
// //               ...Array(data.length - 1).fill('relative'),
// //               'total'
// //             ],
// //             y: [
// //               data[0].altMCF,
// //               ...data.slice(1).map(item => item.altMCF),
// //               null
// //             ],
// //             base: 0,
// //             name: 'Alt MCF',
// //             connector: { line: { color: 'rgb(63, 63, 63)' } },
// //             increasing: { marker: { color: 'green' } },
// //             decreasing: { marker: { color: 'red' } },
// //             totals: { marker: { color: 'blue' } },
// //           }
// //         ]}
// //         layout={{
// //           title: 'MCF Waterfall Chart',
// //           waterfallgap: 0.5,
// //           xaxis: {
// //             title: 'Materials',
// //             tickfont: { size: 16 },
// //             ticks: 'outside',
// //             categoryorder: 'total descending',
// //           },
// //           yaxis: { title: 'MCF Value' },
// //           barmode: 'stack'
// //         }}
// //         config={{ responsive: true }}
// //       />
// //             <button onClick={exportPDF}>Export to PDF</button>

// //     </div>
// //   );
// // };

// // export default WaterfallChart;

















// // import React from 'react';
// // import Plot from 'react-plotly.js';

// // const data = [
// //   { name: 'Motor', MCF: 500, altMCF: 450 },
// //   { name: 'Gears', MCF: 400, altMCF: 380 },
// //   { name: 'Body', MCF: 2000, altMCF: 1800 },
// //   { name: 'Wheel', MCF: 1500, altMCF: 1400 },
// //   { name: 'Spare Wheel', MCF: 300, altMCF: 250 },
// // ];

// // const SimulationWaterfall = () => {
// //   const chartData = [
// //     {
// //       type: 'waterfall',
// //       x: data.map(item => item.name),
// //       measure: [
// //         'relative',
// //         ...Array(data.length - 1).fill('relative'),
// //         'total'
// //       ],
// //       y: data.map(item => item.MCF),
// //       base: 0,
// //       name: 'MCF',
// //       connector: { line: { color: 'rgb(63, 63, 63)' } },
// //       increasing: { marker: { color: 'green' } },
// //       decreasing: { marker: { color: 'red' } },
// //       totals: { marker: { color: 'blue' } },
// //     },
// //     {
// //       type: 'waterfall',
// //       x: data.map(item => item.name),
// //       measure: [
// //         'relative',
// //         ...Array(data.length - 1).fill('relative'),
// //         'total'
// //       ],
// //       y: data.map(item => item.altMCF),
// //       base: 0,
// //       name: 'Alt MCF',
// //       connector: { line: { color: 'rgb(63, 63, 63)' } },
// //       increasing: { marker: { color: 'green' } },
// //       decreasing: { marker: { color: 'red' } },
// //       totals: { marker: { color: 'blue' } },
// //     }
// //   ];

// //   const layout = {
// //     title: 'MCF Waterfall Chart',
// //     waterfallgap: 0.5,
// //     xaxis: {
// //       type: 'category'
// //     },
// //     yaxis: {
// //       title: 'MCF Value'
// //     }
// //   };

// //   return (
// //     <div>
// //       <h1>MCF Waterfall Chart</h1>
// //       <Plot
// //         data={chartData}
// //         layout={layout}
// //       />
// //     </div>
// //   );
// // };

// // export default SimulationWaterfall;




// import React, { useRef } from 'react';
// import Plot from 'react-plotly.js';
// import jsPDF from 'jspdf';
// import GeneratePdfButton from '../components/GeneratePdfButton';

// const data = [
//   { name: 'Motor', MCF: 500, altMCF: 450 },
//   { name: 'Gears', MCF: 400, altMCF: 380 },
//   { name: 'Body', MCF: 2000, altMCF: 1800 },
//   { name: 'Wheel', MCF: 1500, altMCF: 1400 },
//   { name: 'Spare Wheel', MCF: 300, altMCF: 250 },
// ];

// const WaterfallChart = () => {
//   const plotRef = useRef(null);

//   const exportPDF = () => {
//     const plotlyElement = plotRef.current;

//     if (plotlyElement) {
//       const gd = plotlyElement.querySelector('.js-plotly-plot');
//       window.Plotly.toImage(gd, { format: 'png', width: 800, height: 600 }).then((dataUrl) => {
//         const pdf = new jsPDF();
//         pdf.addImage(dataUrl, 'PNG', 15, 40, 180, 160);
//         pdf.save('chart.pdf');
//       }).catch((err) => {
//         console.error('Error generating image:', err);
//       });
//     } else {
//       console.error('Chart element not found.');
//     }
//   };

//   return (
//     <div>
//       <h2>MCF Waterfall Chart</h2>
//       <div ref={plotRef}>
//         <Plot
//           data={[
//             {
//               type: 'waterfall',
//               x: data.map(item => item.name),
//               measure: [
//                 'absolute',
//                 ...Array(data.length - 1).fill('relative'),
//                 'total'
//               ],
//               y: data.map(item => item.MCF),
//               base: 0,
//               name: 'MCF',
//               connector: { line: { color: 'rgb(63, 63, 63)' } },
//               increasing: { marker: { color: 'green' } },
//               decreasing: { marker: { color: 'red' } },
//               totals: { marker: { color: 'blue' } },
//             },
//             {
//               type: 'waterfall',
//               x: data.map(item => item.name),
//               measure: [
//                 'absolute',
//                 ...Array(data.length - 1).fill('relative'),
//                 'total'
//               ],
//               y: data.map(item => item.altMCF),
//               base: 0,
//               name: 'Alt MCF',
//               connector: { line: { color: 'rgb(63, 63, 63)' } },
//               increasing: { marker: { color: 'green' } },
//               decreasing: { marker: { color: 'red' } },
//               totals: { marker: { color: 'blue' } },
//             }
//           ]}
//           layout={{
//             title: 'MCF Waterfall Chart',
//             waterfallgap: 0.5,
//             xaxis: {
//               title: 'Materials',
//               tickfont: { size: 16 },
//               ticks: 'outside',
//               categoryorder: 'total descending',
//             },
//             yaxis: { title: 'MCF Value' },
//             barmode: 'stack'
//           }}
//           config={{ responsive: true }}
//         />
//       </div>
//       <GeneratePdfButton />
//     </div>
//   );
// };

// export default WaterfallChart;
