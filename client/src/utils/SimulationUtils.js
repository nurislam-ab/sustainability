import { message } from 'antd';
import { Button } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, MinusOutlined, DownOutlined, UpOutlined } from '@ant-design/icons';
import { api } from './api';

/**
 * Fetches the components of a product from the API and sets the components state.
 * @param {string} productId - The ID of the product.
 * @param {function} setComponents - The state setter function for components.
 */
export const fetchProductComponents = async (productId, setComponents) => {
    try {
        const response = await api.get(`/products/${productId}/components`);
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

    const sumMCF = (node, parentQuantity = 1) => {
        if (node.is_lowest_hierarchy) {
            const materialName = node.componentMaterial?.name || 'Unknown';
            const adjustedNode = adjustedComponents[node.id];
            const originalMCF = node.total_quantity_mcf || 0;
            const adjustedMCF = adjustedNode ? parseFloat(adjustedNode.total_quantity_mcf) : originalMCF;

            // Adjust MCF values by the quantity of all parent components
            const effectiveQuantity = parentQuantity;
            const effectiveOriginalMCF = originalMCF * effectiveQuantity;
            const effectiveAdjustedMCF = adjustedMCF * effectiveQuantity;

            totalOriginal += effectiveOriginalMCF;
            totalAdjusted += effectiveAdjustedMCF;

            originalData[materialName] = (originalData[materialName] || 0) + effectiveOriginalMCF;
            adjustedData[materialName] = (adjustedData[materialName] || 0) + effectiveAdjustedMCF;
        } else if (node.children) {
            // Propagate the quantity of the current node to its children
            const effectiveQuantity = parentQuantity;
            node.children.forEach((child) => sumMCF(child, effectiveQuantity));
        }
    };

    components.forEach(component => sumMCF(component));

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
 * Sets the data for the charts.
 * @param {object} totalMCFValues - An object containing totalOriginal, totalAdjusted, originalData, and adjustedData.
 * @param {function} setTotalMCFOriginal - The state setter function for total original MCF.
 * @param {function} setTotalMCFAdjusted - The state setter function for total adjusted MCF.
 * @param {function} setOriginalData - The state setter function for original data for the chart.
 * @param {function} setAdjustedData - The state setter function for adjusted data for the chart.
 */
export const setMaterialChartData = (totalMCFValues, setTotalMCFOriginal, setTotalMCFAdjusted, setOriginalData, setAdjustedData) => {
    const { totalOriginal, totalAdjusted, originalData, adjustedData } = totalMCFValues;
    setTotalMCFOriginal(totalOriginal);
    setTotalMCFAdjusted(totalAdjusted);

    const originalDataArray = Object.keys(originalData).map((key) => ({ name: key, y: originalData[key] }));
    const adjustedDataArray = Object.keys(adjustedData).map((key) => ({ name: key, y: adjustedData[key] }));

    // Sort arrays by quantity and take top 5
    const top5OriginalData = originalDataArray.sort((a, b) => b.y - a.y).slice(0, 5);
    const top5AdjustedData = adjustedDataArray.sort((a, b) => b.y - a.y).slice(0, 5);

    // Calculate "Other" data
    const otherOriginalData = originalDataArray.slice(5).reduce((acc, item) => acc + item.y, 0);
    const otherAdjustedData = adjustedDataArray.slice(5).reduce((acc, item) => acc + item.y, 0);

    // Add "Other" data if necessary
    if (otherOriginalData > 0) {
        top5OriginalData.push({ name: 'Other', y: otherOriginalData });
    }
    if (otherAdjustedData > 0) {
        top5AdjustedData.push({ name: 'Other', y: otherAdjustedData });
    }

    // Add Total entry
    top5OriginalData.push({ name: 'Total', isSum: true, y: totalOriginal });
    top5AdjustedData.push({ name: 'Total', isSum: true, y: totalAdjusted });

    setOriginalData(top5OriginalData);
    setAdjustedData(top5AdjustedData);
};
/**
 * Sets the data for the components chart.
 * @param {object} components - The object of components.
 * @param {object} adjustedComponents - The object containing adjusted components data.
 * @param {function} setOriginalData - The state setter function for original data for the chart.
 * @param {function} setAdjustedData - The state setter function for adjusted data for the chart.
 */
export const setComponentChartData = (components, adjustedComponents, setOriginalData, setAdjustedData) => {
    let originalData = {};
    let adjustedData = {};
    let totalOriginalMCF = 0;
    let totalAdjustedMCF = 0;

    const sumMCF = (node, parentQuantity = 1) => {
        if (node.is_lowest_hierarchy === true) {
            const componentName = node.name || 'Unknown';
            const adjustedNode = adjustedComponents[node.id];
            const originalMCF = node.total_quantity_mcf || 0;
            const adjustedMCF = adjustedNode ? parseFloat(adjustedNode.total_quantity_mcf) : originalMCF;

            const effectiveOriginalMCF = originalMCF * parentQuantity;
            const effectiveAdjustedMCF = adjustedMCF * parentQuantity;

            originalData[componentName] = (originalData[componentName] || 0) + effectiveOriginalMCF;
            adjustedData[componentName] = (adjustedData[componentName] || 0) + effectiveAdjustedMCF;

            totalOriginalMCF += effectiveOriginalMCF;
            totalAdjustedMCF += effectiveAdjustedMCF;
        }

        if (node.children) {
            node.children.forEach((child) => sumMCF(child, parentQuantity));
        }
    };

    Object.values(components).forEach(component => sumMCF(component));

    const originalDataArray = Object.keys(originalData).map((key) => ({ name: key, y: originalData[key] }));
    const adjustedDataArray = Object.keys(adjustedData).map((key) => ({ name: key, y: adjustedData[key] }));

    // Sort arrays by quantity and take top 5
    const top5OriginalData = originalDataArray.sort((a, b) => b.y - a.y).slice(0, 5);
    const top5AdjustedData = adjustedDataArray.sort((a, b) => b.y - a.y).slice(0, 5);

    // Calculate "Other" data
    const otherOriginalData = originalDataArray.slice(5).reduce((acc, item) => acc + item.y, 0);
    const otherAdjustedData = adjustedDataArray.slice(5).reduce((acc, item) => acc + item.y, 0);

    // Add "Other" data if necessary
    if (otherOriginalData > 0) {
        top5OriginalData.push({ name: 'Other', y: otherOriginalData });
    }
    if (otherAdjustedData > 0) {
        top5AdjustedData.push({ name: 'Other', y: otherAdjustedData });
    }

    // Add Total entry
    top5OriginalData.push({ name: 'Total', isSum: true, y: totalOriginalMCF });
    top5AdjustedData.push({ name: 'Total', isSum: true, y: totalAdjustedMCF });

    setOriginalData(top5OriginalData);
    setAdjustedData(top5AdjustedData);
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
 * @param {boolean} singleView - Flag to indicate if it's a single view.
 * @param {boolean} isRightTable - Flag to indicate if it's the right table (adjusted components).
 * @param {array} expandedKeys - Array of expanded node keys.
 * @param {function} setExpandedKeys - The state setter function for expanded keys.
 * @param {function} handleAdjustClick - Function to handle adjust button click.
 * @param {object} adjustedComponents - The object containing adjusted components data.
 * @returns {object} - Parsed tree data object.
 */
export const parseTreeData = (node, showAdjustButton, isRightTable, expandedKeys, setExpandedKeys, handleAdjustClick, adjustedComponents, singleView, allAdjustedData) => {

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
                <div className="tree-node-quantity">{adjustedNode.quantity + " x"}</div>
                <div className="tree-node-weight">{adjustedNode.weight + " KG"}</div>
                <div className={`tree-node-material ${isRightTable ? materialClassName : ''}`}>
                    {isRightTable && adjustedNode.newmaterialName ? adjustedNode.newmaterialName : adjustedNode.componentMaterial?.name || (percentageChange ? '' : <MinusOutlined />)}
                </div>
                <div className={`tree-node-mcf ${isRightTable ? mcfClassName : ''}`}>{Number(adjustedNode.total_quantity_mcf).toFixed(2) + " kg CO₂e" || (percentageChange ? '' : <MinusOutlined />)}</div>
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
                    {node.is_lowest_hierarchy && showAdjustButton && singleView && (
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
        children: node.children ? node.children.map((child) => parseTreeData(child, showAdjustButton, isRightTable, expandedKeys, setExpandedKeys, handleAdjustClick, adjustedComponents, singleView)) : [],
    };
};



/**
 * Flattens a nested components array into a flat array.
 * @param {array} components - The array containing nested components.
 * @returns {array} - The flattened array of components.
 */
const flattenComponents = (components) => {
    let flatComponents = [];

    const flatten = (items) => {
        items.forEach(item => {
            flatComponents.push(item);
            if (item.children && item.children.length > 0) {
                flatten(item.children);
            }
        });
    };

    flatten(components);
    return flatComponents;
};
/**
 * Recursively updates the MCF of the parent components.
 * @param {number} parentId - The ID of the parent component.
 * @param {object} adjustedComponents - The object containing adjusted components data.
 * @param {array} allComponents - The array containing all components.
 */
export const updateParentMCF = (parentId, adjustedComponents, allComponents) => {
    // Create a flat list of all components
    const flatComponents = flattenComponents(allComponents);

    // Find the parent component in the flattened list
    const parentComponent = flatComponents.find(component => component.id === parentId);

    if (!parentComponent) {
        return;
    }

    let newTotalMCF = 0;

    // Sum the MCF values of all direct children of the parent component
    if (parentComponent.children && parentComponent.children.length > 0) {
        parentComponent.children.forEach(child => {
            const childComponent = adjustedComponents[child.id] || flatComponents.find(component => component.id === child.id);
            if (childComponent) {
                newTotalMCF += Number(childComponent.total_quantity_mcf);  // Ensure numerical addition
            }
        });

        // Ensure the parent component is included in adjustedComponents
        adjustedComponents[parentId] = {
            ...parentComponent,
            total_quantity_mcf: newTotalMCF,
        };
    }

    // Recursively update the parent's parent
    updateParentMCF(parentComponent.parent_id, adjustedComponents, allComponents);
};