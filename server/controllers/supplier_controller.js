// controllers/supplier_controller.js
import { Supplier, Material } from "../models/index.js";

export const createSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.create(req.body);
    res.status(201).json(supplier);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.findAll();
    res.status(200).json(suppliers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getSupplierById = async (req, res) => {
  try {
    const supplier = await Supplier.findByPk(req.params.id, {
      include: [{ model: Material, as: "materials" }],
    });
    if (!supplier) {
      return res.status(404).json({ error: "Supplier not found" });
    }
    res.status(200).json(supplier);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateSupplier = async (req, res) => {
  try {
    const [updated] = await Supplier.update(req.body, {
      where: { id: req.params.id },
    });
    if (!updated) {
      return res.status(404).json({ error: "Supplier not found" });
    }
    const updatedSupplier = await Supplier.findByPk(req.params.id);
    res.status(200).json(updatedSupplier);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteSupplier = async (req, res) => {
  const supplierId = req.params.id;

  try {
    // Reassign materials to "Other" supplier
    await reassignMaterialsToOtherSupplier([supplierId]);

    const deleted = await Supplier.destroy({
      where: { id: supplierId },
    });

    if (!deleted) {
      return res.status(404).json({ error: "Supplier not found" });
    }
    res.status(204).json({ message: "Supplier deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMaterialsBySupplier = async (req, res) => {
  try {
    const materials = await Material.findAll({
      where: { supplier_id: req.params.id },
      include: [{ model: Supplier, as: "supplier" }],
    });
    res.status(200).json(materials);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const bulkDeleteSuppliers = async (req, res) => {
  const supplierIds = req.body.ids;

  try {
    // Reassign materials to "Other" supplier
    await reassignMaterialsToOtherSupplier(supplierIds);

    // Delete suppliers
    await Supplier.destroy({
      where: {
        id: supplierIds,
      },
    });

    res.status(200).json({ message: "Suppliers deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete suppliers" });
  }
};

const reassignMaterialsToOtherSupplier = async (supplierIds) => {
  // Check if "Other" supplier exists
  let otherSupplier = await Supplier.findOne({
    where: {
      name: "Other",
    },
  });

  // If "Other" supplier does not exist, create it
  if (!otherSupplier) {
    otherSupplier = await Supplier.create({
      name: "Other",
      address: "N/A",
      website: "N/A",
      email: "N/A",
      phone: "N/A",
    });
  }

  // Find all materials related to the suppliers to be deleted
  const materials = await Material.findAll({
    where: {
      supplier_id: supplierIds,
    },
  });

  // Update materials to set their supplier to 'Other' and store the original supplier name
  await Promise.all(
    materials.map(async (material) => {
      await material.update({
        supplier_id: otherSupplier.id,
        original_supplier: material.supplier.name,
      });
    })
  );
};
