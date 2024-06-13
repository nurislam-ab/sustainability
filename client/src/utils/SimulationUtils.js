import axios from 'axios';
import { message } from 'antd';
import { Button } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, MinusOutlined, DownOutlined, UpOutlined } from '@ant-design/icons';

/**
 * Fetches the components of a product from the API and sets the components state.
 * @param {string} productId - The ID of the product.
 * @param {function} setComponents - The state setter function for components.
 */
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

/**
 * Calculates the new MCF (Material Carbon Footprint) for a component based on the selected material.
 * @param {object} component - The component object.
 * @param {object} material - The selected material object.
 * @returns {string} - The new MCF value.
 */
export const calculateNewMCF = (component, material, weight, quantity) => {
    const finalWeight = weight || component.weight;
    const finalQuantity = quantity || component.quantity;
    const factorValue = material.factor_value;
    return (finalWeight * finalQuantity * factorValue).toFixed(2);
};

/**
 * Calculates the percentage change between the new MCF and the old MCF.
 * @param {number} newMCF - The new MCF value.
 * @param {number} oldMCF - The old MCF value.
 * @returns {string} - The percentage change.
 */
export const calculatePercentageChange = (newMCF, oldMCF) => (((newMCF - oldMCF) / oldMCF) * 100).toFixed(2);

/**
 * Calculates the total original and adjusted MCF values.
 * @param {array} components - The array of components.
 * @param {object} adjustedComponents - The object containing adjusted components data.
 * @returns {object} - An object containing totalOriginal, totalAdjusted, originalData, and adjustedData.
 */
export const calculateTotalMCF = (components, adjustedComponents) => {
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

        // Recalculate for parent components
        if (!node.is_lowest_hierarchy && node.children) {
            let totalChildWeight = 0;
            let totalChildMCF = 0;

            node.children.forEach((child) => {
                sumMCF(child);
                const childNode = adjustedComponents[child.id] || child;
                totalChildWeight += (childNode.weight || 0) * (childNode.quantity || 1);
                totalChildMCF += (childNode.total_quantity_mcf || 0);
            });

            node.weight = totalChildWeight;
            node.total_quantity_mcf = totalChildMCF;

            const materialName = node.componentMaterial?.name || 'Unknown';
            originalData[materialName] = (originalData[materialName] || 0) + node.total_quantity_mcf;
            adjustedData[materialName] = (adjustedData[materialName] || 0) + node.total_quantity_mcf;
        }
    };

    components.forEach(sumMCF);

    return { totalOriginal, totalAdjusted, originalData, adjustedData };
};

/**
 * Sets the data for the charts.
 * @param {object} totalMCFValues - An object containing totalOriginal, totalAdjusted, originalData, and adjustedData.
 * @param {function} setTotalMCFOriginal - The state setter function for total original MCF.
 * @param {function} setTotalMCFAdjusted - The state setter function for total adjusted MCF.
 * @param {function} setOriginalData - The state setter function for original data for the chart.
 * @param {function} setAdjustedData - The state setter function for adjusted data for the chart.
 */
export const setChartData = (totalMCFValues, setTotalMCFOriginal, setTotalMCFAdjusted, setOriginalData, setAdjustedData) => {
    const { totalOriginal, totalAdjusted, originalData, adjustedData } = totalMCFValues;

    setTotalMCFOriginal(totalOriginal);
    setTotalMCFAdjusted(totalAdjusted);

    const originalDataArray = Object.keys(originalData).map((key) => ({ name: key, y: originalData[key] }));
    const adjustedDataArray = Object.keys(adjustedData).map((key) => ({ name: key, y: adjustedData[key] }));

    originalDataArray.push({ name: 'Total', isSum: true, y: totalOriginal });
    adjustedDataArray.push({ name: 'Total', isSum: true, y: totalAdjusted });

    setOriginalData(originalDataArray);
    setAdjustedData(adjustedDataArray);
};


/**
 * Calculates the total weight of all components.
 * @param {array} components - The array of components.
 * @param {function} setTotalWeight - The state setter function for total weight.
 */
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

/**
 * Parses the tree data to include necessary details and actions for each node.
 * @param {object} node - The node object.
 * @param {boolean} showAdjustButton - Flag to show or hide the adjust button.
 * @param {boolean} isRightTable - Flag to indicate if it's the right table (adjusted components).
 * @param {array} expandedKeys - Array of expanded node keys.
 * @param {function} setExpandedKeys - The state setter function for expanded keys.
 * @param {function} handleAdjustClick - Function to handle adjust button click.
 * @param {object} adjustedComponents - The object containing adjusted components data.
 * @returns {object} - Parsed tree data object.
 */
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
            <div className="ant-tree-treenode">
                <div className="tree-node-title">{adjustedNode.name || <MinusOutlined />}</div>
                <div className="tree-node-quantity">{adjustedNode.quantity +" x" }</div>
                <div className="tree-node-weight">{adjustedNode.weight + " KG" }</div>
                <div className={`tree-node-material ${isRightTable ? materialClassName : ''}`}>
                    {isRightTable && adjustedNode.newmaterialName ? adjustedNode.newmaterialName : adjustedNode.componentMaterial?.name || (percentageChange ? '' : <MinusOutlined />)}
                </div>
                <div className={`tree-node-mcf ${isRightTable ? mcfClassName : ''}`}>{adjustedNode.total_quantity_mcf + " kg CO₂e" || (percentageChange ? '' : <MinusOutlined />)}</div>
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

/**
 * Updates parent components with the sum of weights and MCF values from their child components.
 * @param {array} components - The array
 * @returns {array} - The updated array of components.
 */

