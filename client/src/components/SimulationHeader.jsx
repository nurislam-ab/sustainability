import React from "react";
import { Typography, Radio } from "antd";

const { Title } = Typography;

const SimulationHeader = ({ selectedView, setSelectedView }) => {
  return (
    <div style={{backgroundColor:"white"}}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Title style={{color:"#002766"}}level={1}>Simulation</Title>
        <Radio.Group
          onChange={(e) => setSelectedView(e.target.value)}
          value={selectedView}
          buttonStyle="solid"
        >
          <Radio.Button
            value="tableView"
            style={{
              backgroundColor: selectedView === "tableView" ? "#002766" : "#fff",
              color: selectedView === "tableView" ? "#fff" : "#002766",
              borderColor: "#002766",
              borderRadius: "4px 0 0 4px",
            }}
          >
            Adjust material
          </Radio.Button>
          <Radio.Button
            value="showGraph"
            style={{
              backgroundColor: selectedView === "showGraph" ? "#002766" : "#fff",
              color: selectedView === "showGraph" ? "#fff" : "#002766",
              borderColor: "#002766",
              borderRadius: "0 4px 4px 0",
            }}
          >
            Show graph
          </Radio.Button>
        </Radio.Group>
      </div>
    </div>
  );
};

export default SimulationHeader;
