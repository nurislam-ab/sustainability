import axios from 'axios';
import { message } from 'antd';
import { Tree, Button, Row, Col, Layout, Card } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, MinusOutlined } from '@ant-design/icons';
import { DownOutlined, UpOutlined  } from '@ant-design/icons';

export const fetchProductComponents = async (productId, setComponents) => {
    try {
        const response = await axios.get(`http://localhost:3001/api/products/${productId}/components`);
        const fetchedComponents = response.data.map((component) => ({
            ...component,
            key: component.id,
        }));
        setComponents(fetchedComponents);
    } catch (error) {
        message.error('Failed to fetch product components');
    }
};

export const calculateNewMCF = (component, material) => {
    const weight = component.weight;
    const factorValue = material.factor_value;
    return (weight * factorValue).toFixed(2);
};

export const calculatePercentageChange = (newMCF, oldMCF) => (((newMCF - oldMCF) / oldMCF) * 100).toFixed(2);

export const calculateTotalMCF = (components, adjustedComponents, setTotalMCFOriginal, setTotalMCFAdjusted, setOriginalData, setAdjustedData) => {
    let totalOriginal = 0;
    let totalAdjusted = 0;
    let originalData = {};
    let adjustedData = {};

    const sumMCF = (node) => {
        if (node.is_lowest_hierarchy) {
            const materialName = node.componentMaterial?.name || 'Unknown';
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

    const originalDataArray = Object.keys(originalData).map((key) => ({ name: key, y: originalData[key] }));
    const adjustedDataArray = Object.keys(adjustedData).map((key) => ({ name: key, y: adjustedData[key] }));

    originalDataArray.push({ name: 'Total', isSum: true, y: totalOriginal });
    adjustedDataArray.push({ name: 'Total', isSum: true, y: totalAdjusted });

    setOriginalData(originalDataArray);
    setAdjustedData(adjustedDataArray);
};

export const calculateTotalWeight = (components, setTotalWeight) => {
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

export const parseTreeData = (node, showAdjustButton, isRightTable, expandedKeys, setExpandedKeys, handleAdjustClick, adjustedComponents) => {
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
                    {isRightTable && adjustedNode.newmaterialName ? adjustedNode.newmaterialName : adjustedNode.componentMaterial?.name || (percentageChange ? '' : <MinusOutlined />)}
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
                                    setExpandedKeys(expandedKeys.filter((key) => key !== node.id));
                                } else {
                                    setExpandedKeys([...expandedKeys, node.id]);
                                }
                            }}
                        >
                            {expandedKeys.includes(node.id) ? <UpOutlined /> : <DownOutlined />}
                        </span>
                    )}
                    {node.is_lowest_hierarchy && showAdjustButton && (
                        <Button
                            size="small"
                            className="adjust-button"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleAdjustClick(node);
                            }}
                        >
                            Adjust
                        </Button>
                    )}
                    {node.is_lowest_hierarchy && !showAdjustButton && !percentageChange && <MinusOutlined />}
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
        children: node.children ? node.children.map((child) => parseTreeData(child, showAdjustButton, isRightTable, expandedKeys, setExpandedKeys, handleAdjustClick, adjustedComponents)) : [],
    };
};
