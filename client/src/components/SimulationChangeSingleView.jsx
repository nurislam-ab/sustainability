import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Tree, Button, message, Row, Col, Layout, Card } from 'antd';
import { DownOutlined, UpOutlined, MinusOutlined } from '@ant-design/icons';
import { Typography } from 'antd';

import '../css/SimulationPage.css'; // Ensure this path matches your project structure
import SimulationHeader from './SimulationHeader';
import SimulationChart from './SimulationChart'; // Ensure this path matches your project structure
import SimulationPcfOverviewCard from './SimulationPcfOverviewCard';
import ModalChooseMaterial from './ModalChooseMaterial';

const { Header, Content } = Layout;
const { Title } = Typography;

const ComponentTree = ({ product }) => {
    const [components, setComponents] = useState([]);
    const [expandedKeys, setExpandedKeys] = useState([]);
    const [selectedView, setSelectedView] = useState("tableView");
    const [isChooseModalOpen, setChooseModalOpen] = useState(false);
    const [materials, setMaterials] = useState([]);
    const [selectedNode, setSelectedNode] = useState(null);
    const [adjustedComponents, setAdjustedComponents] = useState({});

    useEffect(() => {
        fetchProductComponents(product.id);
    }, [product.id]);

    const fetchProductComponents = async (productId) => {
        try {
            const response = await axios.get(`http://localhost:3001/api/products/${productId}/components`);
            const fetchedComponents = response.data.map((component) => ({
                ...component,
                key: component.id,
            }));
            setComponents(fetchedComponents);
        } catch (error) {
            message.error("Failed to fetch product components");
        }
    };

    const onExpand = (keys) => {
        setExpandedKeys(keys);
    };

    const handleAdjustClick = (node) => {
        setSelectedNode(node);
        setChooseModalOpen(true);
    };

    const handleMaterialSelect = (material) => {
        if (selectedNode) {
            setAdjustedComponents(prevState => ({
                ...prevState,
                [selectedNode.id]: {
                    ...selectedNode,
                    material_id: material.name,
                    total_quantity_mcf: material.mcf,
                },
            }));
            setChooseModalOpen(false);
        }
    };

    const renderSwitcherIcon = (expanded) => {
        return expanded ? <UpOutlined /> : <DownOutlined />;
    };

    const parseTreeData = (node, showAdjustButton = true) => {
        const adjustedNode = adjustedComponents[node.id] || node;
        const originalNode = node;
        const isIncreased = adjustedNode.total_quantity_mcf > originalNode.total_quantity_mcf;
        const mcfClassName = isIncreased ? 'mcf-increased' : adjustedNode.total_quantity_mcf < originalNode.total_quantity_mcf ? 'mcf-decreased' : '';

        return {
            title: (
                <div className="tree-node">
                    <div className="tree-node-title">{adjustedNode.name || <MinusOutlined />}</div>
                    <div className="tree-node-material">{adjustedNode.material_id || <MinusOutlined />}</div>
                    <div className={`tree-node-mcf ${mcfClassName}`}>{adjustedNode.total_quantity_mcf || <MinusOutlined />}</div>
                    <div className="tree-node-action">
                        {node.children && node.children.length > 0 && (
                            <span
                                className="custom-tree-switcher"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const expanded = expandedKeys.includes(node.id);
                                    if (expanded) {
                                        setExpandedKeys(expandedKeys.filter(key => key !== node.id));
                                    } else {
                                        setExpandedKeys([...expandedKeys, node.id]);
                                    }
                                }}
                            >
                                {renderSwitcherIcon(expandedKeys.includes(node.id))}
                            </span>
                        )}
                        {node.is_lowest_hierarchy && showAdjustButton && (
                            <Button
                                size="small"
                                className="adjust-button"
                                onClick={(e) => {
                                    e.stopPropagation(); // Prevent the tree node from collapsing/expanding
                                    handleAdjustClick(node);
                                }}
                            >
                                Adjust
                            </Button>
                        )}
                        {node.is_lowest_hierarchy && !showAdjustButton && (
                            <MinusOutlined />
                        )}
                    </div>
                </div>
            ),
            key: node.id,
            children: node.children ? node.children.map(child => parseTreeData(child, showAdjustButton)) : []
        };
    };

    const treeDataLeft = components.length > 0 ? components.map(node => parseTreeData(node, true)) : [];
    const treeDataRight = components.length > 0 ? components.map(node => parseTreeData(node, false)) : [];

    return (
        <Layout>
            <SimulationHeader
                selectedView={selectedView}
                setSelectedView={setSelectedView}
            />

            <Content>
                {selectedView === "tableView" ? (
                    <div>

                        <Row gutter={16}>
                            <Col span={12}>
                                <Card style={{ marginBottom: 20 }}>
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            padding: "10px 0"
                                        }}
                                    >
                                        <Title level={2} style={{ margin: 0 }}>{product.name}</Title>
                                        <Button 
                                        onClick={() => window.location.reload()}
                                        type="primary"
                                            style={{
                                                backgroundColor: "#fff",
                                                color: "#002766",
                                                borderColor: "#002766",
                                                borderRadius: "4px",
                                            }}
                                            
                                        >
                                            Change product
                                        </Button>
                                    </div>
                                    <SimulationPcfOverviewCard
                                        product={product}
                                        selectedComponents={components}
                                    />
                                    <div className="tree-container">
                                        <div className="tree-header">
                                            <div className="header-cell">Part Name</div>
                                            <div className="header-cell">Material</div>
                                            <div className="header-cell">Mcf (kg CO₂e)</div>
                                            <div className="header-cell">Action</div>
                                        </div>
                                        <Tree
                                            className="tree-table"
                                            showLine
                                            switcherIcon={<span />}
                                            treeData={treeDataLeft}
                                            expandedKeys={expandedKeys}
                                            onExpand={onExpand}
                                        />
                                    </div>
                                </Card>
                            </Col>

                            <Col span={12}>
                                <Card style={{ marginBottom: 20 }}>
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            padding: "10px 0"
                                        }}
                                    >
                                        <Title level={2} style={{ margin: 0 }}>{product.name}</Title>
                                        <Button
                                            style={{
                                                backgroundColor: "#4c6ef5",
                                                color: "#fff",
                                                borderColor: "#4c6ef5",
                                                borderRadius: "4px",
                                                fontSize: "16px"
                                            }}
                                        >
                                            Save Simulation
                                        </Button>
                                    </div>
                                    <SimulationPcfOverviewCard
                                        product={product}
                                        selectedComponents={components}
                                    />
                                    <div className="tree-container">
                                        <div className="tree-header">
                                            <div className="header-cell">Part Name</div>
                                            <div className="header-cell">Material</div>
                                            <div className="header-cell">Mcf (kg CO₂e)</div>
                                            <div className="header-cell">Change</div>
                                        </div>
                                        <Tree
                                            className="tree-table"
                                            showLine
                                            switcherIcon={<span />}
                                            treeData={treeDataRight}
                                            expandedKeys={expandedKeys}
                                            onExpand={onExpand}
                                        />
                                    </div>
                                </Card>
                            </Col>
                        </Row>
                    </div>
                ) : (
                    <SimulationChart />
                )}
            </Content>
            <ModalChooseMaterial
                isOpen={isChooseModalOpen}
                onClose={() => setChooseModalOpen(false)}
                materials={materials}
                onSelectMaterial={handleMaterialSelect}
            />
        </Layout>
    );
};

export default ComponentTree;
