import { Product, Component } from "../models/index.js";

export const importProductsAndComponents = async (products) => {
  try {
    for (const product of products) {
      const savedProduct = await Product.create({
        name: product.name,
        image: product.image,
        weight: product.weight || null,
        quantity: product.quantity || null,
        category_id: product.category_id,
        total_quantity_mcf: product.total_quantity_mcf || null,
        is_lowest_hierarchy: product.is_lowest_hierarchy,
        material_id: product.material_id || null,
      });

      console.log(
        `Product saved: ${savedProduct.name} (ID: ${savedProduct.id})`
      );

      await saveComponentsRecursively(product.children, savedProduct.id);
    }
  } catch (error) {
    console.error("Error saving products and components:", error);
    throw error;
  }
};

const saveComponentsRecursively = async (
  components,
  productId,
  parentId = null
) => {
  for (const component of components) {
    console.log(
      `Saving component: ${component.name} under parent ID: ${parentId}`
    );
    const savedComponent = await Component.create({
      product_id: productId,
      parent_id: parentId,
      name: component.name,
      weight: component.weight || null,
      quantity: component.quantity || null,
      total_quantity_mcf: component.total_quantity_mcf || null,
      is_lowest_hierarchy: component.is_lowest_hierarchy,
      material_id: component.material_id || null,
      level: component.level,
    });

    console.log(
      `Component saved: ${savedComponent.name} (ID: ${savedComponent.id})`
    );

    if (component.children && component.children.length > 0) {
      await saveComponentsRecursively(
        component.children,
        productId,
        savedComponent.id
      );
    }
  }
};
