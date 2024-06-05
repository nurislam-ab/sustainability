import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Tree, Button, message, Row, Col, Layout, Card } from 'antd';
import { DownOutlined, UpOutlined, MinusOutlined, ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { Typography } from 'antd';

import '../css/SimulationPage.css'; // Ensure this path matches your project structure
import SimulationHeader from './SimulationHeader';
import SimulationChart from './SimulationChart'; // Ensure this path matches your project structure
import SimulationPcfOverviewCard from './SimulationPcfOverviewCard';
import ModalChooseMaterial from './ModalChooseMaterial';
import WaterfallChart from './WaterfallChart'; // Ensure this path matches your project structure

const { Content } = Layout;
const { Title } = Typography;

const ComponentTree = ({ product }) => {
    const [components, setComponents] = useState([]);
    const [expandedKeys, setExpandedKeys] = useState([]);
    const [selectedView, setSelectedView] = useState("tableView");
    const [isChooseModalOpen, setChooseModalOpen] = useState(false);

    const [selectedNode, setSelectedNode] = useState(null);
    const [adjustedComponents, setAdjustedComponents] = useState({});
    const [totalMCFOriginal, setTotalMCFOriginal] = useState(0);
    const [totalMCFAdjusted, setTotalMCFAdjusted] = useState(0);
    const [totalWeight, setTotalWeight] = useState(0);

    const [originalData, setOriginalData] = useState([]);
    const [adjustedData, setAdjustedData] = useState([]);

    useEffect(() => {
        fetchProductComponents(product.id);
    }, [product.id]);

    useEffect(() => {
        calculateTotalMCF();
        calculateTotalWeight();
    }, [components, adjustedComponents]);

    const fetchProductComponents = async (productId) => {
        try {
            const response = await axios.get(`http://localhost:3001/api/products/${productId}/components`);
            const fetchedComponents = response.data.map((component) => ({
                ...component,
                key: component.id,
            }));
            setComponents(fetchedComponents);
            console.log(fetchedComponents);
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
            const newMCF = calculateNewMCF(selectedNode, material);
            setAdjustedComponents(prevState => ({
                ...prevState,
                [selectedNode.id]: {
                    ...selectedNode,
                    newmaterialName: material.name,
                    factor_value: material.factor_value,
                    total_quantity_mcf: newMCF,
                },
            }));
            setChooseModalOpen(false);
        }
    };

    const calculateNewMCF = (component, material) => {
        const weight = component.weight;
        const factorValue = material.factor_value;
        return (weight * factorValue).toFixed(2);
    };

    const calculateTotalMCF = () => {
        let totalOriginal = 0;
        let totalAdjusted = 0;
        let originalData = {};
        let adjustedData = {};

        const sumMCF = (node) => {
            if (node.is_lowest_hierarchy) {
                const materialName = node.componentMaterial?.name || "Unknown";
                const adjustedNode = adjustedComponents[node.id];
                const originalMCF = node.total_quantity_mcf || 0;
                const adjustedMCF = adjustedNode ? parseFloat(adjustedNode.total_quantity_mcf) : originalMCF;

                totalOriginal += originalMCF;
                totalAdjusted += adjustedMCF;

                originalData[materialName] = (originalData[materialName] || 0) + originalMCF;
                adjustedData[materialName] = (adjustedData[materialName] || 0) + adjustedMCF;
            }
            if (node.children) {
                node.children.forEach(sumMCF);
            }
        };

        components.forEach(sumMCF);

        setTotalMCFOriginal(totalOriginal);
        setTotalMCFAdjusted(totalAdjusted);

        const originalDataArray = Object.keys(originalData).map(key => ({ name: key, y: originalData[key] }));
        const adjustedDataArray = Object.keys(adjustedData).map(key => ({ name: key, y: adjustedData[key] }));

        originalDataArray.push({ name: 'Total', isSum: true, y: totalOriginal });
        adjustedDataArray.push({ name: 'Total', isSum: true, y: totalAdjusted });

        setOriginalData(originalDataArray);
        setAdjustedData(adjustedDataArray);
    };

    const calculateTotalWeight = () => {
        let totalWeight = 0;

        const sumWeight = (node) => {
            if (node.is_lowest_hierarchy) {
                totalWeight += node.weight || 0;
            }

            if (node.children) {
                node.children.forEach(sumWeight);
            }
        };

        components.forEach(sumWeight);
        setTotalWeight(totalWeight);
    };

    const calculatePercentageChange = (newMCF, oldMCF) => {
        return (((newMCF - oldMCF) / oldMCF) * 100).toFixed(2);
    };

    const renderSwitcherIcon = (expanded) => {
        return expanded ? <UpOutlined /> : <DownOutlined />;
    };

    const parseTreeData = (node, showAdjustButton = true, isRightTable = false) => {
        const adjustedNode = isRightTable ? adjustedComponents[node.id] || node : node;
        const originalNode = node;
        const isIncreased = adjustedNode.total_quantity_mcf > originalNode.total_quantity_mcf;
        const isDecreased = adjustedNode.total_quantity_mcf < originalNode.total_quantity_mcf;
        const mcfClassName = isIncreased ? 'mcf-increased' : isDecreased ? 'mcf-decreased' : '';
        const materialClassName = isIncreased ? 'material-increased' : isDecreased ? 'material-decreased' : '';

        const percentageChange = isRightTable && (isIncreased || isDecreased)
            ? calculatePercentageChange(adjustedNode.total_quantity_mcf, originalNode.total_quantity_mcf)
            : null;
        const arrowIcon = isIncreased ? <ArrowUpOutlined /> : isDecreased ? <ArrowDownOutlined /> : null;

        return {
            title: (
                <div className="tree-node">
                    <div className="tree-node-title">{adjustedNode.name || <MinusOutlined />}</div>
                    <div className={`tree-node-material ${isRightTable ? materialClassName : ''}`}>
                        {isRightTable && adjustedNode.newmaterialName ? adjustedNode.newmaterialName :
                            adjustedNode.componentMaterial?.name || (percentageChange ? '' : <MinusOutlined />)}
                    </div>
                    <div className={`tree-node-mcf ${isRightTable ? mcfClassName : ''}`}>{adjustedNode.total_quantity_mcf || (percentageChange ? '' : <MinusOutlined />)}</div>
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
                        {node.is_lowest_hierarchy && !showAdjustButton && !percentageChange && (
                            <MinusOutlined />
                        )}
                        {percentageChange && (
                            <div className={mcfClassName} style={{ marginLeft: '10px', display: 'flex', alignItems: 'center' }}>
                                {percentageChange}%
                                <span style={{ marginLeft: '5px' }}>{arrowIcon}</span>
                            </div>
                        )}

                    </div>
                </div>
            ),
            key: node.id,
            children: node.children ? node.children.map(child => parseTreeData(child, showAdjustButton, isRightTable)) : []
        };
    };

    const treeDataLeft = components.length > 0 ? components.map(node => parseTreeData(node, true, false)) : [];
    const treeDataRight = components.length > 0 ? components.map(node => parseTreeData(node, false, true)) : [];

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
                                        totalMCF={totalMCFOriginal}
                                        weight={totalWeight} // Pass the totalWeight here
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
                                        totalMCF={totalMCFAdjusted}
                                        isAdjusted={true}
                                        originalTotalMCF={totalMCFOriginal}
                                        weight={totalWeight} // Pass the totalWeight here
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
                    <WaterfallChart originalData={originalData} adjustedData={adjustedData} />
                )}
            </Content>
            <ModalChooseMaterial
                isOpen={isChooseModalOpen}
                onClose={() => setChooseModalOpen(false)}
                onSelectMaterial={handleMaterialSelect}
            />
        </Layout>
    );
};

export default ComponentTree;
