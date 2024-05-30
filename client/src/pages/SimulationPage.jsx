// SimulationPage.js
import React, { useState, useEffect } from "react";
import {
  Layout,
  Select,
  Button,
  Card,
  Table,
  Typography,
  message,
  Radio,
  Col,
  Row,
} from "antd";
import SimulationHeader from "../components/SimulationHeader";
import SimulationModeSelection from "../components/SimulationModeSelection";
import SimulationChart from "../components/SimulationChart";
import SimulationChangeOverallView from "../components/SimulationChangeOverallView";
import SimulationChangeSingleView from "../components/SimulationChangeSingleView";
import {
  fetchProductData,
  fetchComponentData,
  fetchMaterialData,
} from "../utils/api";

const { Title, Text } = Typography;
const { Header, Content } = Layout;

const SimulationPage = () => {
  const [products, setProducts] = useState(null);
  const [components, setComponents] = useState(null);
  const [materials, setMaterials] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // For the switch button
  const [showGraph, setShowGraph] = useState(false);
  const [adjustMaterial, setAdjustMaterial] = useState(true);

  const [simulationMode, setSimulationMode] = useState(null);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const products = await fetchProductData();
      setProducts(products);
    } catch (error) {
      console.error("Failed to fetch products", error);
    }
  };

  useEffect(() => {
    if (selectedProduct) {
      fetchComponentAndMaterialData();
    }
  }, [selectedProduct]);

  const fetchComponentAndMaterialData = async () => {
    try {
      const components = await fetchComponentData(selectedProduct.id);
      setComponents(components);
      const materials = await fetchMaterialData();
      setMaterials(materials);
      console.log("Fetched data", components);
    } catch (error) {
      console.error("Failed to fetch components or materials", error);
    }
  };

  return (
    <div>
      <SimulationHeader
        selectedProduct={selectedProduct}
        setAdjustMaterial={setAdjustMaterial}
        setShowGraph={setShowGraph}
        showContent={showContent}
        adjustMaterial={true}
        showGraph={false}
      />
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
          !showGraph &&
          (simulationMode === "overall" ? (
            <SimulationChangeOverallView
              product={selectedProduct}
              productComponents={components}
              productMaterials={materials}
            />
          ) : (
            <SimulationChangeSingleView
              product={selectedProduct}
              selectedComponents={components}
              selectedMaterials={materials}
            />
          ))}
        {showContent && showGraph && (
          <SimulationChart product={selectedProduct} components={components} />
        )}
      </Content>
    </div>
  );
};

export default SimulationPage;
