import React, { Component, useState } from "react";
import { Layout, Typography } from "antd";
import SimulationChangeOverallView from "../components/SimulationChangeOverallView";
import SimulationChangeSingleView from "../components/SimulationChangeSingleView";
import SimulationModeSelection from "../components/SimulationModeSelection";
import "../css/SimulationPage.css";

const { Title } = Typography;
const { Header, Content } = Layout;

const SimulationSelection = () => {
  const [products] = useState([]);
  const [components] = useState([]);
  const [materials] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [simulationMode, setSimulationMode] = useState(null);
  const [showContent, setShowContent] = useState(false);

  return (
    <Layout>
      <Header>
        <Title style={{ color: "white", fontSize: "20px" }} level={2}>
          New simulation
        </Title>
      </Header>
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
              selectedComponents={components}
              selectedMaterials={materials}
            />
          ) : (
            <SimulationChangeSingleView
              product={selectedProduct}
              selectedComponents={components}
              selectedMaterials={materials}
            />
          ))}
      </Content>
    </Layout>
  );
};

export default SimulationSelection;
