import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Tree, Button, message, Row, Col, Layout, Radio } from 'antd';
import { DownOutlined, RightOutlined } from '@ant-design/icons';
import '../css/SimulationPage.css'; // Ensure this path matches your project structure
import SimulationChart from './SimulationChart';
import SimulationPcfOverviewCard from './SimulationPcfOverviewCard';
const { Header, Content } = Layout;
const ComponentTree = ({ product }) => {
    const [components, setComponents] = useState([]);
    const [expandedKeys, setExpandedKeys] = useState([]);
    const [showGraph, setShowGraph] = useState(false);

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
            setExpandedKeys(fetchedComponents.map(component => component.key));
            console.log("Components:", fetchedComponents);
        } catch (error) {
            message.error("Failed to fetch product components");
        }
    };

    const onExpand = (keys) => {
        setExpandedKeys(keys);
    };

    const renderSwitcherIcon = (expanded) => {
        return expanded ? <DownOutlined /> : <RightOutlined />;
    };

    const parseTreeData = (node) => {
        return {
            title: (
                <div className="tree-node">
                    <div className="tree-node-title">{node.name}</div>
                    <div className="tree-node-material">{node.material_id}</div>
                    <div className="tree-node-mcf">{node.total_quantity_mcf}</div>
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
                        {node.is_lowest_hierarchy && (
                            <Button size="small" className="adjust-button">Adjust</Button>
                        )}
                    </div>
                </div>
            ),
            key: node.id,
            children: node.children ? node.children.map(parseTreeData) : []
        };
    };

    const treeData = components.length > 0 ? components.map(parseTreeData) : [];

    return (
        <Layout>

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
            {showGraph ? (
                <SimulationChart />
            ) : (
                <div>
                    <Row gutter={16}>

                        <Col span={12}>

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
                                    defaultExpandAll
                                    switcherIcon={<span />}
                                    treeData={treeData}
                                    expandedKeys={expandedKeys}
                                    onExpand={onExpand}
                                />
                            </div>
                        </Col>
                        <Col span={12}>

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
                                    defaultExpandAll
                                    switcherIcon={<span />}
                                    treeData={treeData}
                                    expandedKeys={expandedKeys}
                                    onExpand={onExpand}
                                />
                            </div>
                        </Col>
                    </Row>
                </div>
            )}
        </Layout>
    );
};

export default ComponentTree;
