// SimulationPage.js
import React, { useState, useEffect } from "react";
import {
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
import SimulationChart from "../components/SimulationChart";
import SimulationChangeOverallView from "../components/SimulationChangeOverallView";

const { Option } = Select;
const { Title, Text } = Typography;

const sampleProducts = [
  { id: 1, name: "Labeling machine", weight: 2132, total_quantity_mcf: 100 },
  {
    id: 2,
    name: "Labeling machine - v2",
    weight: 4321,
    total_quantity_mcf: 200,
  },
];

const sampleComponents = [
  { id: 1, name: "Motor", material: "-ST52-3", mcf: 34.44, quantity: 10 },
  { id: 2, name: "Gears", material: "Rubber A", mcf: 22.12, quantity: 15 },
  { id: 3, name: "Rad", material: "Recycled Rubber", mcf: 18.75, quantity: 20 },
  {
    id: 4,
    name: "Reifen",
    material: "Another Rubber",
    mcf: 29.64,
    quantity: 8,
  },
  { id: 5, name: "Motor2", material: "-ST52-3", mcf: 34.44, quantity: 10 },
  {
    id: 6,
    name: "Rad2",
    material: "Recycled Rubber",
    mcf: 18.75,
    quantity: 20,
  },
];

const sampleMaterials = [
  { id: 1, name: "-ST52-3", mcf: 34.44 },
  { id: 2, name: "Rubber A", mcf: 22.12 },
  { id: 3, name: "Recycled Rubber", mcf: 18.75 },
  { id: 4, name: "Another Rubber", mcf: 29.64 },
];

const SimulationPage = () => {
  const [products] = useState(sampleProducts);
  const [components, setComponents] = useState(sampleComponents);
  const [materials] = useState(sampleMaterials);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showGraph, setShowGraph] = useState(false);
  const [adjustMaterial, setAdjustMaterial] = useState(true);

  useEffect(() => {
    // Uncomment these functions and use them once the API is ready
    // fetchComponentData();
    // fetchMaterialData();
  }, []);

  // const fetchComponentData = async (productId) => {
  //   try {
  //     const response = await axios.get(`http://localhost:3001/api/products/${productId}/components`);
  //     setComponents(response.data);
  //   } catch (error) {
  //     console.error('Failed to fetch components', error);
  //   }
  // };

  // const fetchMaterialData = async () => {
  //   try {
  //     const response = await axios.get('http://localhost:3001/api/materials');
  //     setMaterials(response.data);
  //   } catch (error) {
  //     console.error('Failed to fetch materials', error);
  //   }
  // };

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
        {selectedProduct !== null && (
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
      <Select
        placeholder="Select a product"
        style={{ width: 300, marginBottom: 20 }}
        onChange={(value) => {
          setSelectedProduct(products.find((p) => p.id === value));
        }}
      >
        {products.map((product) => (
          <Option key={product.id} value={product.id}>
            {product.name}
          </Option>
        ))}
      </Select>

      {selectedProduct &&
        (showGraph ? (
          <SimulationChart />
        ) : (
          <SimulationChangeOverallView
            product={selectedProduct}
            selectedComponents={components}
            selectedMaterials={materials}
          />
        ))}
    </div>
  );
};

export default SimulationPage;
