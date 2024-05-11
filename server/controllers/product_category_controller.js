import ProductCategory from '../models/ProductCategory.js';

// Get all product categories
export const getAllProductCategories = async (req, res) => {
    try {
        const productCategories = await ProductCategory.findAll();
        res.status(200).json(productCategories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new product category
export const createProductCategory = async (req, res) => {
    try {
        const newProductCategory = await ProductCategory.create(req.body);
        res.status(201).json(newProductCategory);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a product category by id
export const getProductCategoryById = async (req, res) => {
    try {
        const productCategory = await ProductCategory.findByPk(req.params.id);
        if (productCategory) {
            res.status(200).json(productCategory);
        } else {
            res.status(404).json({ message: 'Product category not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update a product category by id
export const updateProductCategory = async (req, res) => {
    try {
        const updatedProductCategory = await ProductCategory.update(req.body, {
            where: { Category_ID: req.params.id }
        });
        if (updatedProductCategory[0] === 1) {
            res.status(200).json({ message: 'Product category updated successfully' });
        } else {
            res.status(404).json({ message: 'Product category not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a product category by id
export const deleteProductCategory = async (req, res) => {
    try {
        const deletedProductCategory = await ProductCategory.destroy({
            where: { Category_ID: req.params.id }
        });
        if (deletedProductCategory === 1) {
            res.status(200).json({ message: 'Product category deleted successfully' });
        } else {
            res.status(404).json({ message: 'Product category not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};