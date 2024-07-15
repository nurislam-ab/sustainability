import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Product from "./Product.js";
import Material from "./Material.js";
import Component from "./Component.js";
import ProductCategory from "./ProductCategory.js";
import CompanyProfile from "./CompanyProfile.js";

const Simulation = sequelize.define(
  "Simulation",
  {
    name: {
      type: DataTypes.STRING,
      required: true,
      trim: true,
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Product,
        key: "id",
      },
    },
    company_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: CompanyProfile,
        key: "id",
      },
    },
    components: {
      type: DataTypes.JSON,
      allowNull: false,
      get() {
        const rawValue = this.getDataValue("components");
        return JSON.parse(rawValue || "[]");
      },
      set(value) {
        this.setDataValue("components", JSON.stringify(value));
      },
    },
    componentOriginalData: {
      type: DataTypes.JSON,
      allowNull: false,
      get() {
        const rawValue = this.getDataValue("componentOriginalData");
        return JSON.parse(rawValue || "[]");
      },
      set(value) {
        this.setDataValue("componentOriginalData", JSON.stringify(value));
      },
    },
    componentAdjustedData: {
      type: DataTypes.JSON,
      allowNull: false,
      get() {
        const rawValue = this.getDataValue("componentAdjustedData");
        return JSON.parse(rawValue || "[]");
      },
      set(value) {
        this.setDataValue("componentAdjustedData", JSON.stringify(value));
      },
    },
    materialOriginalData: {
      type: DataTypes.JSON,
      allowNull: false,
      get() {
        const rawValue = this.getDataValue("materialOriginalData");
        return JSON.parse(rawValue || "[]");
      },
      set(value) {
        this.setDataValue("materialOriginalData", JSON.stringify(value));
      },
    },
    materialAdjustedData: {
      type: DataTypes.JSON,
      allowNull: false,
      get() {
        const rawValue = this.getDataValue("materialAdjustedData");
        return JSON.parse(rawValue || "[]");
      },
      set(value) {
        this.setDataValue("materialAdjustedData", JSON.stringify(value));
      },
    },
    original_product: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "Simulations",
    timestamps: true,
  }
);

export default Simulation;

// import { DataTypes } from "sequelize";
// import sequelize from "../config/database.js";
// import Product from "./Product.js";
// import Material from "./Material.js";
// import Component from "./Component.js";
// import ProductCategory from "./ProductCategory.js";
// import CompanyProfile from "./CompanyProfile.js";

// const Simulation = sequelize.define(
//   "Simulation",
//   {
//     name: {
//       type: DataTypes.STRING,
//       required: true,
//       trim: true,
//     },
//     product_id: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       references: {
//         model: Product,
//         key: "id",
//       },
//     },
//     // component_id: {
//     //   type: DataTypes.INTEGER,
//     //   allowNull: false,
//     //   references: {
//     //     model: Component,
//     //     key: "id",
//     //   },
//     // },
//     // material_id: {
//     //   type: DataTypes.INTEGER,
//     //   allowNull: false,
//     //   references: {
//     //     model: Material,
//     //     key: "id",
//     //   },
//     // // },
//     // emission_level: {
//     //   type: DataTypes.FLOAT,
//     //   allowNull: false,
//     // },
//     // weight: {
//     //   type: DataTypes.FLOAT,
//     //   allowNull: false,
//     // },
//     // quantity: {
//     //   type: DataTypes.INTEGER,
//     //   allowNull: false,
//     // },
//     // category_id: {
//     //   type: DataTypes.INTEGER,
//     //   references: {
//     //     model: ProductCategory,
//     //     key: "id",
//     //   },
//     // },
//     company_id: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       references: {
//         model: CompanyProfile,
//         key: "id",
//       },
//     },

//     components: {
//       type: DataTypes.JSON,
//       allowNull: false,
//       references: {
//         model: Component,
//         key: "component",
//       },
//     },
//     },

//     componentOriginalData: {
//       type: DataTypes.JSON,
//       allowNull: false,
//     },
//     componentAdjustedData: {
//       type: DataTypes.JSON,
//       allowNull: false,
//     },
//     materialOriginalData: {
//       type: DataTypes.JSON,
//       allowNull: false,
//     },
//     materialAdjustedData: {
//       type: DataTypes.JSON,
//       allowNull: false,
//     },
//   },
//   {
//     tableName: "Simulations",
//     timestamps: true,
//   }
// );

// export default Simulation;
