/**
 * SimulationModeSelection.jsx
 * 
 * This file defines the SimulationModeSelection component which allows the user to select a product
 * and choose a simulation mode (overall or component-by-component adjustment) before starting the simulation.
 */

import React, { useEffect, useState, useContext } from "react";
import { Select, Button, Typography, Radio, Card, Row, Col } from "antd";
import "../css/SimulationPage.css";
import { api } from "../utils/api";
import { AdminContext } from "../AdminContext";

const { Option } = Select;
const { Title, Paragraph } = Typography;

/**
 * SimulationModeSelection
 * 
 * Allows the user to select a product and choose a simulation mode.
 * 
 * @param {Object} props - The component props.
 * @param {Object} props.selectedProduct - The currently selected product.
 * @param {function} props.setSelectedProduct - Function to set the selected product.
 * @param {string} props.simulationMode - The currently selected simulation mode.
 * @param {function} props.setSimulationMode - Function to set the simulation mode.
 * @param {boolean} props.showContent - Flag to show/hide the content.
 * @param {function} props.setShowContent - Function to set the show content flag.
 * @returns {JSX.Element} The SimulationModeSelection component.
 */
const SimulationModeSelection = ({
  selectedProduct,
  setSelectedProduct,
  simulationMode,
  setSimulationMode,
  showContent,
  setShowContent,
}) => {
  const [products, setProducts] = useState([]);
  const { selectedCompanyId } = useContext(AdminContext);

  // Fetch products when the component mounts or selectedCompanyId changes
  useEffect(() => {
    fetchProducts();
  }, [selectedCompanyId]);

  /**
   * Fetch products from the API and filter by selected company ID.
   */
  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");
      const filtered = response.data.filter(
        (product) => product.company_id === selectedCompanyId
      );
      setProducts(filtered);
    } catch (error) {
      console.error("Failed to fetch products", error);
    }
  };

  return (
    <div>
      {!showContent ? (
        <Row className="simulation-content" gutter={16}>
          <Col span={12}>
            <div className="selection-panel">
              <Title level={4}>Choose a product</Title>
              <Paragraph>
                Here you can choose a product and select simulation mode to
                adjust the material and see the simulated product carbon
                footprint.
              </Paragraph>
              <Select
                placeholder="Choose a product"
                style={{ width: "100%", marginBottom: 20, height: "60px" }}
                onChange={(value) =>
                  setSelectedProduct(products.find((p) => p.id === value))
                }
              >
                {products.map((product) => (
                  <Option key={product.id} value={product.id}>
                    {product.name}
                  </Option>
                ))}
              </Select>
              <Radio.Group
                onChange={(e) => setSimulationMode(e.target.value)}
                style={{ width: "100%" }}
              >
                <Card
                  hoverable
                  className={`simulation-radio ${
                    simulationMode === "overall" ? "selected" : ""
                  }`}
                  onClick={() => setSimulationMode("overall")}
                >
                  <Radio value="overall">
                    <span>Global Material Change</span>
                    <Paragraph className="radio-description">
                      You can change all materials used in different components
                      at once.
                    </Paragraph>
                  </Radio>
                </Card>
                <Card
                  hoverable
                  className={`simulation-radio ${
                    simulationMode === "single" ? "selected" : ""
                  }`}
                  onClick={() => setSimulationMode("single")}
                >
                  <Radio value="single">
                    <span>Component-by-Component Adjustment</span>
                    <Paragraph className="radio-description">
                      You can change a single material in every component one by
                      one.
                    </Paragraph>
                  </Radio>
                </Card>
              </Radio.Group>
              <Button
                type="primary"
                style={{ width: "100%", marginTop: 20, marginBottom: 20 }}
                disabled={!selectedProduct || !simulationMode}
                onClick={() => setShowContent(true)}
              >
                Start simulation
              </Button>
            </div>
          </Col>
          <Col span={12}>
            <div className="simulation-panel">
              <Title level={4}>Simulation</Title>
              <Paragraph>Choose a product and simulation mode first!</Paragraph>
            </div>
          </Col>
        </Row>
      ) : // Conditional rendering logic will be handled in the parent component
      null}
    </div>
  );
};

export default SimulationModeSelection;
