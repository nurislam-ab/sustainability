import React from "react";
import { Typography, Radio } from "antd";

const { Title } = Typography;

const SimulationHeader = ({
  selectedProduct,
  showContent,
  setAdjustMaterial,
  setShowGraph,
  adjustMaterial,
  showGraph,
}) => {
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Title level={2}>Simulation</Title>

        {selectedProduct !== null && showContent && (
          <Radio.Group
            onChange={(e) => {
              return e.target.value;
            }}
            defaultValue="adjustMaterial"
          >
            <Radio.Button
              value="adjustMaterial"
              onClick={() => {
                setAdjustMaterial(true);
                setShowGraph(false);
              }}
              type={adjustMaterial ? "primary" : "default"}
            >
              Adjust material
            </Radio.Button>
            <Radio.Button
              value="showGraph"
              onClick={() => {
                setShowGraph(true);
                setAdjustMaterial(false);
              }}
              type={showGraph ? "primary" : "default"}
            >
              Show graph
            </Radio.Button>
          </Radio.Group>
        )}
      </div>
      <p>
        Here you can choose a product and adjust the material to see the
        simulated product carbon footprint.
      </p>
    </div>
  );
};

export default SimulationHeader;
