import React, { useState } from "react";
import { Layout, Typography } from "antd";
import SimulationChangeOverallView from "../components/SimulationChangeOverallView";
import SimulationChangeSingleView from "../components/SimulationChangeSingleView";
import SimulationModeSelection from "../components/SimulationModeSelection";
import "../css/SimulationPage.css";

const { Title } = Typography;
const { Header, Content } = Layout;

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

const SimulationSelection = () => {
    const [products] = useState(sampleProducts);
    const [components] = useState(sampleComponents);
    const [materials] = useState(sampleMaterials);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [simulationMode, setSimulationMode] = useState(null);
    const [showContent, setShowContent] = useState(false);

    return (
        <Layout>
            <Header>
                <Title style={{ color: "white", fontSize: "20px" }} level={2}>New simulation</Title>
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
                {showContent && (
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
            </Content>
        </Layout>
    );
};

export default SimulationSelection;
