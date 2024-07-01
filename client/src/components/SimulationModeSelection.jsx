import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Select, Button, Typography, Radio, Card, Row, Col } from "antd";
import "../css/SimulationPage.css";

const { Option } = Select;
const { Title, Paragraph } = Typography;

const SimulationModeSelection = ({
    selectedProduct,
    setSelectedProduct,
    simulationMode,
    setSimulationMode,
    showContent,
    setShowContent,
}) => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await axios.get("http://localhost:3001/api/products");
            setProducts(response.data);
            setFilteredProducts(response.data);
        } catch (error) {
            console.error("Failed to fetch products", error);
        }
    };

    return (
        <div >
            {!showContent ? (
                <Row className="simulation-content" gutter={16}>
                    <Col span={12}>
                        <div className="selection-panel">
                            <Title level={4}>Choose a product</Title>
                            <Paragraph>
                                Here you can choose a product and select simulation mode to adjust the material and see the simulated product carbon footprint.
                            </Paragraph>
                            <Select
                                placeholder="Choose a product"
                                style={{ width: '100%', marginBottom: 20, height: "60px" }}
                                onChange={(value) => setSelectedProduct(products.find((p) => p.id === value))}
                            >
                                {filteredProducts.map((product) => (
                                    <Option key={product.id} value={product.id}>
                                        {product.name}
                                    </Option>
                                ))}
                            </Select>
                            <Radio.Group
                                onChange={(e) => setSimulationMode(e.target.value)}
                                style={{ width: '100%' }}
                            >
                                <Card
                                    hoverable
                                    className={`simulation-radio ${simulationMode === 'overall' ? 'selected' : ''}`}
                                    onClick={() => setSimulationMode("overall")}
                                >
                                    <Radio value="overall">
                                        <span>Global Material Change</span>
                                        <Paragraph className="radio-description">
                                            You can change all materials used in different components at once.
                                        </Paragraph>
                                    </Radio>
                                </Card>
                                <Card
                                    hoverable
                                    className={`simulation-radio ${simulationMode === 'single' ? 'selected' : ''}`}
                                    onClick={() => setSimulationMode("single")}
                                >
                                    <Radio value="single">
                                        <span>Component-by-Component Adjustment</span>
                                        <Paragraph className="radio-description">
                                            You can change a single material in every component one by one.
                                        </Paragraph>
                                    </Radio>
                                </Card>
                            </Radio.Group>
                            <Button
                                type="primary"
                                style={{ width: '100%', marginTop: 20, marginBottom: 20}}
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
            ) : (
                // Conditional rendering logic will be handled in the parent component
                null
            )}
        </div>
    );
};

export default SimulationModeSelection;
