import Sequelize from 'sequelize';
import sequelize from '../config/database.js';

const ProductCategory = sequelize.define('ProductCategory', {
    Category_ID: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    Category_Name: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: false
    },
    Description: {
        type: Sequelize.TEXT
    }
}, {
    // Optionen
    timestamps: false, // Deaktiviert createdAt und updatedAt Spalten
    tableName: 'ProductCategories' // Gibt den Tabellennamen explizit an
});

export default ProductCategory;