// // SimulationChart.js
// import React from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";

// const data = [
//   { name: "Motor", MCF: 500, altMCF: 450 },
//   { name: "Gears", MCF: 400, altMCF: 380 },
//   { name: "Body", MCF: 2000, altMCF: 1800 },
//   { name: "Wheel", MCF: 1500, altMCF: 1400 },
//   { name: "Spare Wheel", MCF: 300, altMCF: 250 },
// ];

// const processData = (data) => {
//   let totalMCF = 0;
//   let totalAltMCF = 0;
//   return data.map((item) => {
//     totalMCF += item.MCF;
//     totalAltMCF += item.altMCF;
//     return {
//       ...item,
//       cumulativeMCF: totalMCF,
//       cumulativeAltMCF: totalAltMCF,
//     };
//   });
// };

// const SimulationChart = () => {
//   const processedData = processData(data);
//   return (
//     <div style={{ display: "flex", justifyContent: "space-around" }}>
//       <div style={{ flex: 1, marginRight: "10px" }}>
//         <h2>MCF Waterfall Chart</h2>
//         <ResponsiveContainer width="100%" height={400}>
//           <BarChart
//             data={processedData}
//             margin={{
//               top: 20,
//               right: 30,
//               left: 20,
//               bottom: 5,
//             }}
//           >
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Legend />
//             <Bar dataKey="cumulativeMCF" fill="#8884d8" name="Cumulative MCF" />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//       <div style={{ flex: 1, marginLeft: "10px" }}>
//         <h2>Alternative MCF Waterfall Chart</h2>
//         <ResponsiveContainer width="100%" height={400}>
//           <BarChart
//             data={processedData}
//             margin={{
//               top: 20,
//               right: 30,
//               left: 20,
//               bottom: 5,
//             }}
//           >
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Legend />
//             <Bar
//               dataKey="cumulativeAltMCF"
//               fill="#82ca9d"
//               name="Cumulative Alt MCF"
//             />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// };

// export default SimulationChart;

// SimulationChart.js
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Motor", MCF: 500, altMCF: 450 },
  { name: "Gears", MCF: 400, altMCF: 380 },
  { name: "Body", MCF: 2000, altMCF: 1800 },
  { name: "Wheel", MCF: 1500, altMCF: 1400 },
  { name: "Spare Wheel", MCF: 300, altMCF: 250 },
];

const SimulationChart = () => {
  return (
    <div style={{ display: "flex", justifyContent: "space-around" }}>
      <ResponsiveContainer width="100%" height={600}>
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="MCF" fill="#8884d8" name="MCF" />
          <Bar dataKey="altMCF" fill="#82ca9d" name="Alt MCF" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SimulationChart;
