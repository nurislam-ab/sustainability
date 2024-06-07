import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Layout, Row, Col, Card, Button, Tree, message } from 'antd';
import { DownOutlined, UpOutlined, MinusOutlined, ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { Typography } from 'antd';
import axios from 'axios';
import SimulationHeader from './SimulationHeader';
import SimulationPcfOverviewCard from './SimulationPcfOverviewCard';
import ModalChooseMaterial from './ModalChooseMaterial';
import WaterfallChart from './WaterfallChart';
import { 
    fetchProductComponents, 
    calculateNewMCF, 
    calculatePercentageChange, 
    parseTreeData, 
    calculateTotalMCF, 
    calculateTotalWeight 
} from '../utils/SimulationUtils';

const { Content } = Layout;
const { Title } = Typography;

const ComponentTree = ({ product }) => {
    const [components, setComponents] = useState([]);
    const [expandedKeys, setExpandedKeys] = useState([]);
    const [selectedView, setSelectedView] = useState('tableView');
    const [isChooseModalOpen, setChooseModalOpen] = useState(false);
    const [selectedNode, setSelectedNode] = useState(null);
    const [adjustedComponents, setAdjustedComponents] = useState({});
    const [totalMCFOriginal, setTotalMCFOriginal] = useState(0);
    const [totalMCFAdjusted, setTotalMCFAdjusted] = useState(0);
    const [totalWeight, setTotalWeight] = useState(0);
    const [originalData, setOriginalData] = useState([]);
    const [adjustedData, setAdjustedData] = useState([]);

    useEffect(() => {
        fetchProductComponents(product.id, setComponents);
    }, [product.id]);

    useEffect(() => {
        calculateTotalMCF(components, adjustedComponents, setTotalMCFOriginal, setTotalMCFAdjusted, setOriginalData, setAdjustedData);
        calculateTotalWeight(components, setTotalWeight);
    }, [components, adjustedComponents]);

    const handleExpand = (keys) => {
        setExpandedKeys(keys);
    };

    const handleAdjustClick = (node) => {
        setSelectedNode(node);
        setChooseModalOpen(true);
    };

    const handleMaterialSelect = (material) => {
        if (selectedNode) {
            const newMCF = calculateNewMCF(selectedNode, material);
            setAdjustedComponents((prevState) => ({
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

    const treeDataLeft = components.map((node) => parseTreeData(node, true, false, expandedKeys, setExpandedKeys, handleAdjustClick, adjustedComponents));
    const treeDataRight = components.map((node) => parseTreeData(node, false, true, expandedKeys, setExpandedKeys, handleAdjustClick, adjustedComponents));

    return (
        <Layout>
            <SimulationHeader selectedView={selectedView} setSelectedView={setSelectedView} />
            <Content>
                {selectedView === 'tableView' ? (
                    <div>
                        <Row gutter={16}>
                            <Col span={12}>
                                <Card style={{ marginBottom: 20 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0' }}>
                                        <Title level={2} style={{ margin: 0 }}>{product.name}</Title>
                                        <Button
                                            onClick={() => window.location.reload()}
                                            type="primary"
                                            style={{ backgroundColor: '#fff', color: '#002766', borderColor: '#002766', borderRadius: '4px' }}
                                        >
                                            Change product
                                        </Button>
                                    </div>
                                    <SimulationPcfOverviewCard
                                        product={product}
                                        totalMCF={totalMCFOriginal}
                                        weight={totalWeight}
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
                                            onExpand={handleExpand}
                                        />
                                    </div>
                                </Card>
                            </Col>
                            <Col span={12}>
                                <Card style={{ marginBottom: 20 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0' }}>
                                        <Title level={2} style={{ margin: 0 }}>{product.name}</Title>
                                        <Button
                                            style={{ backgroundColor: '#4c6ef5', color: '#fff', borderColor: '#4c6ef5', borderRadius: '4px', fontSize: '16px' }}
                                        >
                                            Save Simulation
                                        </Button>
                                    </div>
                                    <SimulationPcfOverviewCard
                                        product={product}
                                        totalMCF={totalMCFAdjusted}
                                        isAdjusted={true}
                                        originalTotalMCF={totalMCFOriginal}
                                        weight={totalWeight}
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
                                            onExpand={handleExpand}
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

ComponentTree.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
    }).isRequired,
};

export default ComponentTree;
