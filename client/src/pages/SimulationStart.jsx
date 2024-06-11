import React, { Component, useState } from "react";
import { Layout, Typography } from "antd";
import SimulationChangeOverallView from "../components/SimulationChangeOverallView";
import SimulationChangeSingleView from "../components/SimulationChangeSingleView";
import SimulationModeSelection from "../components/SimulationModeSelection";
import "../css/SimulationPage.css";
import SimulationHeader from "../components/SimulationHeader";

const { Title } = Typography;
const { Header, Content } = Layout;

const SimulationSelection = () => {
  const [products] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [simulationMode, setSimulationMode] = useState(null);
  const [showContent, setShowContent] = useState(false);

  return (
    <Layout>
      
        {!showContent && (
          <Header>
          <Title style={{ color:"#002766"}} level={1}>New Simulation</Title>
          </Header>
        )}
      
      <Content style={{ padding: "20px" }}>

        <SimulationModeSelection
          products={products}
          selectedProduct={selectedProduct}
          setSelectedProduct={setSelectedProduct}
          simulationMode={simulationMode}
          setSimulationMode={setSimulationMode}
          showContent={showContent}
          setShowContent={setShowContent}
        />
        {showContent &&
          (simulationMode === "overall" ? (
            <SimulationChangeOverallView
              product={selectedProduct}

            />
          ) : (
            <SimulationChangeSingleView
              product={selectedProduct}
            />
          ))}
      </Content>
    </Layout>
  );
};

export default SimulationSelection;
