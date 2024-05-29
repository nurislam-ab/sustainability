import React, { useState } from "react";
import { Select, Button, Typography, Radio, Card, Row, Col, Layout } from "antd";
import SimulationChangeOverallView from "../components/SimulationChangeOverallView";
import SimulationChangeSingleView from "../components/SimulationChangeSingleView";
import "../css/SimulationPage.css";

// Ant Design components destructuring for easier use
const { Option } = Select;
const { Title, Paragraph } = Typography;
const { Header, Content } = Layout;

// Sample data for products, components, and materials
const sampleProducts = [
    { id: 1, name: "Labeling machine", weight: 2132, total_quantity_mcf: 100 },
    { id: 2, name: "Labeling machine - v2", weight: 4321, total_quantity_mcf: 200 },
];

const sampleComponents = [
    { id: 1, name: "Motor", material: "-ST52-3", mcf: 34.44, quantity: 10 },
    { id: 2, name: "Gears", material: "Rubber A", mcf: 22.12, quantity: 15 },
    { id: 3, name: "Rad", material: "Recycled Rubber", mcf: 18.75, quantity: 20 },
    { id: 4, name: "Reifen", material: "Another Rubber", mcf: 29.64, quantity: 8 },
    { id: 5, name: "Motor2", material: "-ST52-3", mcf: 34.44, quantity: 10 },
    { id: 6, name: "Rad2", material: "Recycled Rubber", mcf: 18.75, quantity: 20 },
];

const sampleMaterials = [
    { id: 1, name: "-ST52-3", mcf: 34.44 },
    { id: 2, name: "Rubber A", mcf: 22.12 },
    { id: 3, name: "Recycled Rubber", mcf: 18.75 },
    { id: 4, name: "Another Rubber", mcf: 29.64 },
];

// Main component for simulation selection and view
const SimulationSelection = () => {
    const [products] = useState(sampleProducts);
    const [components] = useState(sampleComponents);
    const [materials] = useState(sampleMaterials);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [simulationMode, setSimulationMode] = useState(null);
    const [showContent, setShowContent] = useState(false);

    return (
        <Layout>
            <Header >
                {/* Page Title */}
                <Title style={{ color: "white", fontSize: "20px" }} level={2}>New simulation</Title>
            </Header>
            <Content style={{ padding: "20px" }}>
                <div className="simulation-container">

                    {/* Conditional rendering: Show either selection panel or simulation view */}
                    {!showContent ? (
                        <Row className="simulation-content" gutter={16}>
                            {/* Selection panel */}
                            <Col span={12}>
                                <div className="selection-panel">
                                    <Title level={4}>Choose a product</Title>
                                    <Paragraph>
                                        Here you can choose a product and select simulation mode to adjust the material and see the simulated product carbon footprint.
                                    </Paragraph>
                                    {/* Product selection dropdown */}
                                    <Select
                                        placeholder="Choose a product"
                                        style={{ width: '100%', marginBottom: 20 }}
                                        onChange={(value) => setSelectedProduct(products.find((p) => p.id === value))}
                                    >
                                        {products.map((product) => (
                                            <Option key={product.id} value={product.id}>
                                                {product.name}
                                            </Option>
                                        ))}
                                    </Select>
                                    {/* Simulation mode selection */}
                                    <Radio.Group
                                        onChange={(e) => setSimulationMode(e.target.value)}
                                        style={{ width: '100%' }}
                                    >
                                        {/* Option for changing overall material */}
                                        <Card
                                            hoverable
                                            className={`simulation-radio ${simulationMode === 'overall' ? 'selected' : ''}`}
                                            onClick={() => setSimulationMode("overall")}
                                        >
                                            <Radio value="overall">
                                                <span>Change overall material</span>
                                                <Paragraph className="radio-description">
                                                    You can change all materials used in different components at once.
                                                </Paragraph>
                                            </Radio>
                                        </Card>
                                        {/* Option for changing single material */}
                                        <Card
                                            hoverable
                                            className={`simulation-radio ${simulationMode === 'single' ? 'selected' : ''}`}
                                            onClick={() => setSimulationMode("single")}
                                        >
                                            <Radio value="single">
                                                <span>Change single material</span>
                                                <Paragraph className="radio-description">
                                                    You can change a single material in every component one by one.
                                                </Paragraph>
                                            </Radio>
                                        </Card>
                                    </Radio.Group>
                                    {/* Start simulation button */}
                                    <Button
                                        type="primary"
                                        style={{ width: '100%', marginTop: 20 }}
                                        disabled={!selectedProduct || !simulationMode}
                                        onClick={() => setShowContent(true)}
                                    >
                                        Start simulation
                                    </Button>
                                </div>
                            </Col>
                            {/* Initial simulation message */}
                            <Col span={12}>
                                <div className="simulation-panel">
                                    <Title level={4}>Simulation</Title>
                                    <Paragraph>Choose a product first!</Paragraph>
                                </div>
                            </Col>
                        </Row>
                    ) : (
                        // Render the appropriate simulation view based on the selected mode
                        simulationMode === 'overall' ? (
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
                        )
                    )}
                </div>
            </Content>
        </Layout>

    );
};

export default SimulationSelection;
