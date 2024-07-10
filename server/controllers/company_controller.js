import CompanyProfile from "../models/CompanyProfile.js";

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
