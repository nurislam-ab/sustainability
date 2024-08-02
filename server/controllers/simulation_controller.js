import {
  Simulation,
  Product,
  Component,
  Material,
  ProductCategory,
  CompanyProfile,
} from "../models/index.js";

// export const getSimulationById = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const simulation = await Simulation.findByPk(id, {
//       include: [
//         {
//           model: Product,
//           as: "product",
//           include: [{ model: ProductCategory, as: "productCategory" }],
//         },
//         { model: Component, as: "component" },
//         { model: Material, as: "material" },
//         { model: CompanyProfile, as: "company" },
//       ],
//       attributes: {
//         include: ["material_adjusted_data", "component_adjusted_data"],
//       },
//     });
//     if (simulation) {
//       res.json(simulation);
//     } else {
//       res.status(404).send("Simulation not found");
//     }
//   } catch (err) {
//     console.error("Error fetching simulation:", err);
//     res.status(500).send("Server error");
//   }
// };

// even more outdated
// export const getSimulations = async (req, res) => {
//   try {
//     const simulations = await Simulation.findAll({
//       include: [
//         {
//           model: Product,
//           as: "product",
//           include: [{ model: ProductCategory, as: "productCategory" }],
//         },
//         { model: Component, as: "component" },
//         { model: Material, as: "material" },
//         { model: CompanyProfile, as: "company" },
//       ],
//     });
//     res.json(simulations);
//   } catch (err) {
//     console.error("Error fetching simulations:", err);
//     res.status(500).send("Server error");
//   }
// };

// export const createSimulation = async (req, res) => {
//   const { product_id, components, company_id, name } = req.body;

//   // Log the received request body
//   //console.log('Received request body:', req.body);

//   try {
//     // Validate inputs
//     if (!product_id || !components || !Array.isArray(components) || components.length === 0 || !company_id) {
//       return res.status(400).send('Missing required fields in request body');
//     }

//     //Including check, when there are companies in the backend
//     console.log(company_id);
//     // Check if the company exists
//     const companyProfile = await CompanyProfile.findByPk(company_id);
//     if (!companyProfile) {
//       return res.status(404).send('Company not found');
//     }

//     // Create an array to hold the created simulations
//     const createdSimulations = [];

//     // Iterate over the components and create simulations for each one
//     for (const component of components) {
//       const { component_id, material_id, emission_level, weight, quantity } = component;

//       // Validate each component's inputs
//       if (!component_id || !material_id || !emission_level || !weight || !quantity || !name) {
//         return res.status(400).send('Missing required fields in component');
//       }

//       // Ensure material_id is a valid integer
//       const materialIdInt = parseInt(material_id, 10);
//       if (isNaN(materialIdInt)) {
//         return res.status(400).send('Invalid material_id');
//       }

//       const simulation = await Simulation.create({
//         product_id,
//         component_id,
//         material_id: materialIdInt,
//         emission_level: parseFloat(emission_level),
//         weight: parseFloat(weight),
//         quantity: parseInt(quantity, 10),
//         company_id: company_id,
//         name: name,

//         //should also work
//         //company_id,
//       });

//       // Log the created simulation object
//       console.log('Created simulation:', simulation);

//       createdSimulations.push(simulation);
//     }

//     res.status(201).json(createdSimulations);
//   } catch (err) {
//     // Log the error details
//     console.error('Error creating simulation:', err);

//     res.status(500).send("Server error");
//   }
// };

// export const getSimulations = async (req, res) => {
//   try {
//     const simulations = await Simulation.findAll({
//       include: [
//         {
//           model: Product,
//           as: "product",
//           include: [{ model: ProductCategory, as: "productCategory" }],
//         },
//         { model: Component, as: "component" },
//         { model: Material, as: "material" },
//         { model: CompanyProfile, as: "company" },
//       ],
//       attributes: {
//         include: ["material_adjusted_data", "component_adjusted_data"],
//       },
//     });
//     res.json(simulations);
//   } catch (err) {
//     console.error("Error fetching simulations:", err);
//     res.status(500).send("Server error");
//   }
// };

// export const createSimulation = async (req, res) => {
//   const {
//     product_id,
//     components,
//     company_id,
//     name,
//     material_adjusted_data,
//     component_adjusted_data,
//   } = req.body;

//   try {
//     // Validate inputs
//     if (
//       !product_id ||
//       !components ||
//       !Array.isArray(components) ||
//       components.length === 0 ||
//       !company_id ||
//       !name
//     ) {
//       return res.status(400).send("Missing required fields in request body");
//     }

//     // Check if the company exists
//     const companyProfile = await CompanyProfile.findByPk(company_id);
//     if (!companyProfile) {
//       return res.status(404).send("Company not found");
//     }

//     // Create the simulation
//     const simulation = await Simulation.create({
//       product_id,
//       company_id,
//       name,
//       material_adjusted_data,
//       component_adjusted_data,
//     });

//     // Create simulations for each component
//     const createdSimulations = [];
//     for (const component of components) {
//       const { component_id, material_id, emission_level, weight, quantity } =
//         component;

//       // Validate each component's inputs
//       if (
//         !component_id ||
//         !material_id ||
//         !emission_level ||
//         !weight ||
//         !quantity
//       ) {
//         return res.status(400).send("Missing required fields in component");
//       }

//       // Ensure material_id is a valid integer
//       const materialIdInt = parseInt(material_id, 10);
//       if (isNaN(materialIdInt)) {
//         return res.status(400).send("Invalid material_id");
//       }

//       const componentSimulation = await Simulation.create({
//         product_id,
//         component_id,
//         material_id: materialIdInt,
//         emission_level: parseFloat(emission_level),
//         weight: parseFloat(weight),
//         quantity: parseInt(quantity, 10),
//         company_id,
//         name,

//         material_adjusted_data,
//         component_adjusted_data,
//       });

//       createdSimulations.push(componentSimulation);
//     }

//     res.status(201).json({ simulation, components: createdSimulations });
//   } catch (err) {
//     console.error("Error creating simulation:", err);
//     res.status(500).send("Server error");
//   }
// };

// export const updateSimulation = async (req, res) => {
//   const { id } = req.params;
//   const { product_id, component_id, material_id, emission_level, weight, quantity, company_id, name } = req.body;

//   try {
//     const simulation = await Simulation.findByPk(id);
//     if (simulation) {

//       //When company is in backend
//       // // Check if the company exists
//       // const companyProfile = await CompanyProfile.findByPk(company_id);
//       // if (!companyProfile) {
//       //   return res.status(404).send('Company not found');
//       // }

//       simulation.product_id = product_id;
//       simulation.component_id = component_id;
//       simulation.material_id = parseInt(material_id, 10);
//       simulation.emission_level = parseFloat(emission_level);
//       simulation.weight = parseFloat(weight);
//       simulation.quantity = parseInt(quantity, 10);
//       simulation.company_id = company_id;
//       simulation.name = name;
//       await simulation.save();
//       res.json(simulation);
//     } else {
//       res.status(404).send("Simulation not found");
//     }
//   } catch (err) {
//     console.error("Error updating simulation:", err);
//     res.status(500).send("Server error");
//   }
// };

// export const createSimulation = async (req, res) => {
//   const {
//     product_id,
//     components,
//     company_id,
//     name,
//     componentOriginalData,
//     componentAdjustedData,
//     materialOriginalData,
//     materialAdjustedData,
//   } = req.body;

//   try {
//     // Validate inputs
//     if (
//       !product_id ||
//       !components ||
//       !Array.isArray(components) ||
//       components.length === 0 ||
//       !company_id ||
//       !name ||
//       !componentOriginalData ||
//       !componentAdjustedData ||
//       !materialOriginalData ||
//       !materialAdjustedData
//     ) {
//       return res.status(400).send("Missing required fields in request body");
//     }

//     // Check if the company exists
//     const companyProfile = await CompanyProfile.findByPk(company_id);
//     if (!companyProfile) {
//       return res.status(404).send("Company not found");
//     }

//     // Create an array to hold the created simulations
//     const createdSimulations = [];

//     // Iterate over the components and create simulations for each one
//     for (const component of components) {
//       const { component_id, material_id, emission_level, weight, quantity } =
//         component;

//       // Validate each component's inputs
//       if (
//         !component_id ||
//         !material_id ||
//         !emission_level ||
//         !weight ||
//         !quantity
//       ) {
//         return res.status(400).send("Missing required fields in component");
//       }

//       // Ensure material_id is a valid integer
//       const materialIdInt = parseInt(material_id, 10);
//       if (isNaN(materialIdInt)) {
//         return res.status(400).send("Invalid material_id");
//       }
//     }
//     const simulation = await Simulation.create({
//       product_id,
//       component_id,
//       material_id: materialIdInt,
//       emission_level: parseFloat(emission_level),
//       weight: parseFloat(weight),
//       quantity: parseInt(quantity, 10),
//       company_id: company_id,
//       name: name,
//       componentOriginalData,
//       componentAdjustedData,
//       materialOriginalData,
//       materialAdjustedData,
//     });

//     createdSimulations.push(simulation);

//     res.status(201).json(createdSimulations);
//   } catch (err) {
//     console.error("Error creating simulation:", err);
//     res.status(500).send("Server error");
//   }
// };

export const createSimulation = async (req, res) => {
  const {
    name,
    product_id,
    company_id,
    components,
    componentOriginalData,
    componentAdjustedData,
    materialOriginalData,
    materialAdjustedData,
  } = req.body;

  try {
    // Validate inputs
    if (
      !name ||
      !product_id ||
      // !Array.isArray(components) ||
      components.length === 0 ||
      !company_id ||
      !components ||
      !componentOriginalData ||
      !componentAdjustedData ||
      !materialOriginalData ||
      !materialAdjustedData
    ) {
      return res.status(400).send("Missing required fields in request body");
    }

    // Check if the company exists
    const companyProfile = await CompanyProfile.findByPk(company_id);
    if (!companyProfile) {
      return res.status(404).send("Company not found");
    }

    // Validate each component's inputs
    for (const component of components) {
      const { component_id, material_id, emission_level, weight, quantity } =
        component;

      if (
        !component_id ||
        !material_id ||
        !emission_level ||
        !weight ||
        !quantity
      ) {
        return res.status(400).send("Missing required fields in component");
      }

      // Ensure material_id is a valid integer
      const materialIdInt = parseInt(material_id, 10);
      if (isNaN(materialIdInt)) {
        return res.status(400).send("Invalid material_id");
      }
    }

    // Create the simulation with the validated data
    const simulation = await Simulation.create({
      name,
      product_id,
      company_id,
      components, // Save the components array as part of the simulation
      componentOriginalData,
      componentAdjustedData,
      materialOriginalData,
      materialAdjustedData,
    });

    res.status(201).json(simulation);
  } catch (err) {
    console.error("Error creating simulation:", err);
    res.status(500).send("Server error");
  }
};

// export const updateSimulation = async (req, res) => {
//   const { id } = req.params;
//   const {
//     product_id,
//     component_id,
//     material_id,
//     emission_level,
//     weight,
//     quantity,
//     company_id,
//     name,
//     material_adjusted_data,
//     component_adjusted_data,
//   } = req.body;

//   try {
//     const simulation = await Simulation.findByPk(id);
//     if (simulation) {
//       simulation.product_id = product_id;
//       simulation.component_id = component_id;
//       simulation.material_id = parseInt(material_id, 10);
//       simulation.emission_level = parseFloat(emission_level);
//       simulation.weight = parseFloat(weight);
//       simulation.quantity = parseInt(quantity, 10);
//       simulation.company_id = company_id;
//       simulation.name = name;
//       simulation.material_adjusted_data = material_adjusted_data;
//       simulation.component_adjusted_data = component_adjusted_data;

//       await simulation.save();
//       res.json(simulation);
//     } else {
//       res.status(404).send("Simulation not found");
//     }
//   } catch (err) {
//     console.error("Error updating simulation:", err);
//     res.status(500).send("Server error");
//   }
// };

// export const updateSimulation = async (req, res) => {
//   const { id } = req.params;
//   const {
//     product_id,
//     component_id,
//     material_id,
//     emission_level,
//     weight,
//     quantity,
//     company_id,
//     name,
//     componentOriginalData,
//     componentAdjustedData,
//     materialOriginalData,
//     materialAdjustedData,
//   } = req.body;

//   try {
//     const simulation = await Simulation.findByPk(id);
//     if (simulation) {
//       simulation.product_id = product_id;
//       simulation.component_id = component_id;
//       simulation.material_id = parseInt(material_id, 10);
//       simulation.emission_level = parseFloat(emission_level);
//       simulation.weight = parseFloat(weight);
//       simulation.quantity = parseInt(quantity, 10);
//       simulation.company_id = company_id;
//       simulation.name = name;
//       simulation.componentOriginalData = componentOriginalData;
//       simulation.componentAdjustedData = componentAdjustedData;
//       simulation.materialOriginalData = materialOriginalData;
//       simulation.materialAdjustedData = materialAdjustedData;

//       await simulation.save();
//       res.json(simulation);
//     } else {
//       res.status(404).send("Simulation not found");
//     }
//   } catch (err) {
//     console.error("Error updating simulation:", err);
//     res.status(500).send("Server error");
//   }
// };

export const updateSimulation = async (req, res) => {
  const { id } = req.params;
  const {
    product_id,
    components,
    company_id,
    name,
    componentOriginalData,
    componentAdjustedData,
    materialOriginalData,
    materialAdjustedData,
  } = req.body;

  try {
    const simulation = await Simulation.findByPk(id);
    if (simulation) {
      // Validate inputs
      if (
        !product_id ||
        !components ||
        !Array.isArray(components) ||
        components.length === 0 ||
        !company_id ||
        !name ||
        !componentOriginalData ||
        !componentAdjustedData ||
        !materialOriginalData ||
        !materialAdjustedData
      ) {
        return res.status(400).send("Missing required fields in request body");
      }

      // Check if the company exists
      const companyProfile = await CompanyProfile.findByPk(company_id);
      if (!companyProfile) {
        return res.status(404).send("Company not found");
      }

      // Validate each component's inputs
      for (const component of components) {
        const { component_id, material_id, emission_level, weight, quantity } =
          component;

        if (
          !component_id ||
          !material_id ||
          !emission_level ||
          !weight ||
          !quantity
        ) {
          return res.status(400).send("Missing required fields in component");
        }

        // Ensure material_id is a valid integer
        const materialIdInt = parseInt(material_id, 10);
        if (isNaN(materialIdInt)) {
          return res.status(400).send("Invalid material_id");
        }
      }

      // Update the simulation with the validated data
      simulation.product_id = product_id;
      simulation.company_id = company_id;
      simulation.name = name;
      simulation.componentOriginalData = componentOriginalData;
      simulation.componentAdjustedData = componentAdjustedData;
      simulation.materialOriginalData = materialOriginalData;
      simulation.materialAdjustedData = materialAdjustedData;
      simulation.components = components;

      await simulation.save();
      res.json(simulation);
    } else {
      res.status(404).send("Simulation not found");
    }
  } catch (err) {
    console.error("Error updating simulation:", err);
    res.status(500).send("Server error");
  }
};

export const deleteSimulation = async (req, res) => {
  const { id } = req.params;

  try {
    const simulation = await Simulation.findByPk(id);
    if (simulation) {
      await simulation.destroy();
      res.status(204).send();
    } else {
      res.status(404).send("Simulation not found");
    }
  } catch (err) {
    console.error("Error deleting simulation:", err);
    res.status(500).send("Server error");
  }
};

export const getSimulationById = async (req, res) => {
  const { id } = req.params;

  try {
    const simulation = await Simulation.findByPk(id, {
      include: [
        {
          model: Product,
          as: "product",
          include: [{ model: ProductCategory, as: "productCategory" }],
        },
        { model: Component, as: "component" },
        { model: Material, as: "material" },
        { model: CompanyProfile, as: "company" },
      ],
    });
    if (simulation) {
      res.json(simulation);
    } else {
      res.status(404).send("Simulation not found");
    }
  } catch (err) {
    console.error("Error fetching simulation:", err);
    res.status(500).send("Server error");
  }
};

export const getSimulations = async (req, res) => {
  try {
    const simulations = await Simulation.findAll({
      include: [
        {
          model: Product,
          as: "product",
          include: [{ model: ProductCategory, as: "productCategory" }],
        },
        { model: Component, as: "component" },
        { model: Material, as: "material" },
        { model: CompanyProfile, as: "company" },
      ],
    });
    res.json(simulations);
  } catch (err) {
    console.error("Error fetching simulations:", err);
    res.status(500).send("Server error");
  }
};
