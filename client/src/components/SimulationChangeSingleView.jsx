import React, { useState, useEffect } from "react";
import { Table, Typography, Select, Button, Card, Row, Col, message, Layout, Radio } from "antd";
import axios from "axios";
import SimulationPcfOverviewCard from "../components/SimulationPcfOverviewCard";
import SimulationChart from "./SimulationChart";

const { Option } = Select;
const { Title, Text } = Typography;
const { Header, Content } = Layout;

const sampleMaterials = [
    { id: 1, name: "-ST52-3", mcf: 34.44 },
    { id: 2, name: "Rubber A", mcf: 22.12 },
    { id: 3, name: "Recycled Rubber", mcf: 18.75 },
    { id: 4, name: "Another Rubber", mcf: 29.64 },
];

const SimulationChangeSingleView = ({
    product,
    selectedComponents,
    selectedMaterials,
}) => {
    const [components, setComponents] = useState([]);
    const [materials] = useState(selectedMaterials);
    const [showGraph, setShowGraph] = useState(false);

    useEffect(() => {
        fetchProductComponents(product.id);
    }, [product.id]);

    const fetchProductComponents = async () => {
        try {
            const response = await axios.get(`http://localhost:3001/api/products/${product.id}/components`);
            const fetchedComponents = response.data.map((component) => ({
                ...component,
                material: component.componentMaterial ? component.componentMaterial.name : null,
                mcf: component.componentMaterial ? component.componentMaterial.mcf : null,
            }));
            setComponents(fetchedComponents);
            calculateMCF(fetchedComponents);
        } catch (error) {
            message.error("Failed to fetch product components");
        }
    };

    const handleMaterialChange = (value, record) => {
        const selectedMaterial = materials.find(
            (material) => material.name === value
        );
        if (!selectedMaterial) {
            message.error("Selected material not found");
            return;
        }
        const newComponents = components.map((item) => {
            if (item.id === record.id) {
                return {
                    ...item,
                    material: selectedMaterial.name,
                    mcf: selectedMaterial.mcf,
                };
            }
            return item;
        });
        setComponents(newComponents);
        calculateMCF(newComponents);
    };

    const calculateMCF = (components) => {
        // Group components by material
        const groupedComponents = components.reduce((groups, component) => {
            const key = component.material;
            if (!groups[key]) {
                groups[key] = [];
            }
            groups[key].push(component);
            return groups;
        }, {});

        // Calculate total MCF for each group
        const totalMCFs = {};
        for (const material in groupedComponents) {
            totalMCFs[material] = groupedComponents[material].reduce(
                (total, comp) => total + (comp.mcf * comp.quantity || 1),
                0
            );
        }
    };

    // Define the table columns
    const columns = [
        {
            title: "Component",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Material",
            dataIndex: "material",
            key: "material",
            render: (text, record) => (
                <Select
                    value={text}
                    style={{ width: 120 }}
                    onChange={(value) => handleMaterialChange(value, record)}
                    disabled={record.is_lowest_hierarchy !== true}
                >
                    {materials.map((material) => (
                        <Option key={material.id} value={material.name}>
                            {material.name}
                        </Option>
                    ))}
                </Select>
            ),
        },
        {
            title: "McF (kg CO₂e)",
            dataIndex: "mcf",
            key: "mcf",
            render: (text) => <span>{text} kg CO₂e</span>,
        },
        {
            title: "Action",
            key: "action",
            render: (text, record) =>
                record.is_lowest_hierarchy === true ? (
                    <Button onClick={() => console.log("Adjust clicked")}>Adjust</Button>
                ) : null,
        },
    ];

    // Function to recursively format components into a nested structure
    const formatComponents = (components) => {
        const map = new Map();
        const roots = [];
        components.forEach((comp) => {
            map.set(comp.id, { ...comp, children: [] });
        });
        components.forEach((comp) => {
            if (comp.parent_id) {
                map.get(comp.parent_id).children.push(map.get(comp.id));
            } else {
                roots.push(map.get(comp.id));
            }
        });
        return roots;
    };

    // Format components into a hierarchical structure
    const data = formatComponents(components);

    return (
        <Layout>
            <Header>
                <Radio.Group
                    onChange={(e) => {
                        const value = e.target.value;
                        if (value === "adjustMaterial") {
                            setShowGraph(false);
                        } else if (value === "showGraph") {
                            setShowGraph(true);
                        }
                    }}
                    defaultValue="adjustMaterial"
                >
                    <Radio.Button value="adjustMaterial">
                        Adjust material
                    </Radio.Button>
                    <Radio.Button value="showGraph">
                        Show graph
                    </Radio.Button>
                </Radio.Group>
            </Header>
            <Content>
                {showGraph ? (
                    <SimulationChart data={data} />
                ) : (
                    <Row gutter={24} style={{ width: "100%", margin: "0px" }}>
                        {/* Left panel */}
                        <Col
                            span={12}
                            style={{
                                padding: "0px",
                                boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
                                borderRadius: "8px",
                            }}
                        >
                            <Card bordered={false} style={{ height: "100%" }}>
                                <SimulationPcfOverviewCard
                                    product={product}
                                    selectedComponents={components}
                                />
                                <Table
                                    columns={columns}
                                    dataSource={data}
                                    pagination={false}
                                    expandable={{
                                        expandRowByClick: true,
                                        rowExpandable: (record) => record.children.length > 0,
                                    }}
                                />
                            </Card>
                        </Col>
                        {/* Right panel */}
                        <Col
                            span={12}
                            style={{
                                padding: "0px",
                                boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
                                borderRadius: "8px",
                            }}
                        >
                            <Card bordered={false} style={{ height: "100%" }}>
                                <SimulationPcfOverviewCard
                                    product={product}
                                    selectedComponents={components}
                                />
                                <Table
                                    columns={columns}
                                    dataSource={data}
                                    pagination={false}
                                    expandable={{
                                        expandRowByClick: true,
                                        rowExpandable: (record) => record.children.length > 0,
                                    }}
                                />
                                <Button
                                    type="primary"
                                    danger
                                    ghost
                                    style={{
                                        bottom: "0",
                                        left: "50%",
                                        transform: "translateX(-50%)",
                                        marginTop: "20px",
                                    }}
                                >
                                    Delete simulation
                                </Button>
                            </Card>
                        </Col>
                    </Row>
                )}
            </Content>
        </Layout>
    );
};

export default SimulationChangeSingleView;
