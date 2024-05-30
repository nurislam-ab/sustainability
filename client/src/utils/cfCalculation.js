// src/utils/utils.js

/**
 * Calculate the Material Carbon Footprint (MCF) for components.
 * @param {Array} components - The list of components.
 * @return {Object} - The total MCF grouped by material.
 */
export const calculateMCF = (components) => {
  // Group components by material
  const groupedComponents = components.reduce((groups, component) => {
    const key = component.componentMaterial
      ? component.componentMaterial.name
      : "Unknown";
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
  return totalMCFs;
};

/**
 * Calculate the Product Carbon Footprint (PCF) for a product.
 * @param {Object} product - The product object.
 * @param {Array} components - The list of components for the product.
 * @return {Number} - The total PCF for the product.
 */
export const calculatePCF = (product, components) => {
  const totalMCF = components.reduce((total, component) => {
    return total + (component.mcf * component.quantity || 1);
  }, 0);
  return totalMCF / product.weight;
};
