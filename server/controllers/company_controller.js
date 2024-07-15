import CompanyProfile from "../models/CompanyProfile.js";
import { Op } from "sequelize";
import Product from "../models/Product.js";
// controllers/company_controller.js

export const getCompanyById = async (req, res) => {
  const { id } = req.params;

  try {
    const profile = await CompanyProfile.findByPk(id);
    if (profile) {
      res.json(profile);
    } else {
      res.status(404).json({ message: "Company Profile not found" });
    }
  } catch (error) {
    console.error("Error fetching company profile:", error);
    res.status(500).json({ message: error.message });
  }
};

export const getCompanyProfiles = async (req, res) => {
  try {
    const profiles = await CompanyProfile.findAll();
    res.json(profiles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCompanyProfile = async (req, res) => {
  try {
    const profile = await CompanyProfile.create(req.body);
    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCompanyProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await CompanyProfile.update(req.body, {
      where: { id: id },
    });
    if (updated) {
      const updatedProfile = await CompanyProfile.findOne({
        where: { id: id },
      });
      res.json({ profile: updatedProfile });
    } else {
      res.status(404).json({ message: "Company Profile not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCompanyProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await CompanyProfile.destroy({
      where: { id: id },
    });
    if (deleted) {
      res.json({ message: "Company Profile deleted successfully" });
    } else {
      res.status(404).json({ message: "Company Profile not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const checkCompanyName = async (req, res) => {
  const { name } = req.query;

  try {
    const profile = await CompanyProfile.findOne({ where: { name } });
    if (profile) {
      res.json({ exists: true });
    } else {
      res.json({ exists: false });
    }
  } catch (error) {
    console.error("Error checking company name:", error);
    res.status(500).json({ message: error.message });
  }
};

// Bulk delete companies function
export const bulkDeleteCompanies = async (req, res) => {
  const companyIds = req.body.ids;

  try {
    // Find the "Other" company
    const otherCompany = await CompanyProfile.findOne({
      where: { name: "Other" },
    });

    if (!otherCompany) {
      return res.status(400).json({ error: '"Other" company not found' });
    }

    // Filter out the "Other" company from the delete list
    const filteredCompanyIds = companyIds.filter(
      (id) => id !== otherCompany.id
    );

    if (filteredCompanyIds.length === 0) {
      return res.status(400).json({ error: "No valid companies to delete" });
    }

    // Reassign any related records to the "Other" company before deleting
    await reassignRelatedRecordsToOtherCompany(
      filteredCompanyIds,
      otherCompany.id
    );

    // Delete the filtered companies
    const result = await CompanyProfile.destroy({
      where: {
        id: {
          [Op.in]: filteredCompanyIds,
        },
      },
    });

    if (result) {
      res.status(200).json({ message: "Companies deleted successfully" });
    } else {
      res.status(500).json({ error: "Failed to delete companies" });
    }
  } catch (error) {
    console.error("Failed to delete companies:", error);
    res.status(500).json({ error: "Failed to delete companies" });
  }
};

const reassignRelatedRecordsToOtherCompany = async (
  companyIds,
  otherCompanyId
) => {
  // Example of reassigning related records, adjust according to your actual relationships
  await Product.update(
    { company_id: otherCompanyId },
    {
      where: {
        company_id: {
          [Op.in]: companyIds,
        },
      },
    }
  );

  // Add more reassignments if necessary for other related models
};
