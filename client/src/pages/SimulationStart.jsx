/**
 * SimulationSelection.jsx
 * 
 * This file defines the SimulationSelection component which handles the selection of simulation mode
 * and displays the appropriate simulation view based on the selected mode (overall or single view).
 */

import React, { useState } from "react";
import { Layout } from "antd";
import SimulationChangeOverallView from "../components/SimulationChangeOverallView";
import SimulationChangeSingleView from "../components/SimulationChangeSingleView";
import SimulationModeSelection from "../components/SimulationModeSelection";
import "../css/SimulationPage.css";

const { Header, Content } = Layout;

/**
 * SimulationSelection
 * 
 * Handles the selection of simulation mode and displays the appropriate simulation view based on the selected mode.
 * 
 * @returns {JSX.Element} The SimulationSelection component.
 */
const SimulationSelection = () => {
  const [products] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [simulationMode, setSimulationMode] = useState(null);
  const [showContent, setShowContent] = useState(false);

  return (
    <Layout>
      {!showContent && (
        <Header>
          <h1>New Simulation</h1>
        </Header>
      )}
      <Content>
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
            <SimulationChangeOverallView product={selectedProduct} />
          ) : (
            <SimulationChangeSingleView product={selectedProduct} />
          ))}
      </Content>
    </Layout>
  );
};

export default SimulationSelection;
