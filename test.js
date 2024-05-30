// // controllers/ComponentController.js
// const db = require("../models");
// const Component = db.components;

// async function fetchHierarchy(componentIds) {
//   const components = await Component.findAll({
//     where: { id: componentIds },
//     include: [
//       {
//         model: Component,
//         as: "children",
//         // Recursively include children
//         include: [
//           {
//             model: Component,
//             as: "children",
//           },
//         ],
//       },
//     ],
//   });

//   return components;
// }

// exports.getProductComponents = async (req, res) => {
//   const { productId } = req.params;

//   try {
//     // First, get top-level components
//     let topLevelComponents = await Component.findAll({
//       where: { productId: productId, parentId: null },
//       include: [
//         {
//           model: Component,
//           as: "children",
//         },
//       ],
//     });

//     // If deeper hierarchy is needed, fetch recursively
//     let allComponents = await fetchHierarchy(
//       topLevelComponents.map((comp) => comp.id)
//     );

//     res.json(allComponents);
//   } catch (error) {
//     console.error("Error fetching product components:", error);
//     res.status(500).send({
//       message: "Failed to retrieve components for the product.",
//     });
//   }
// };

// export const getComponentsGroupedByMaterial = async (productId) => {
//   try {
//     const productComponents = await Component.findAll({
//       where: { productId: productId },
//       include: [
//         {
//           model: Material,
//           required: true, // Ensures only components with materials are fetched
//         },
//       ],
//     });

//     const groupedByMaterial = productComponents.reduce((acc, component) => {
//       // Using the material name or ID as the key
//       const key = component.Material.id; // or component.Material.name if you prefer
//       if (!acc[key]) {
//         acc[key] = {
//           material: component.Material,
//           components: [],
//         };
//       }
//       acc[key].components.push(component);
//       return acc;
//     }, {});

//     return groupedByMaterial;
//   } catch (error) {
//     console.error("Error fetching components grouped by materials:", error);
//     throw new Error("Failed to retrieve components due to a server error.");
//   }
// };
