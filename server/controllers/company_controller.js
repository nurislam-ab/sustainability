import CompanyProfile from "../models/CompanyProfile.js";

// controllers/company_controller.js

export const createCompanyProfile = async (req, res) => {
    try {
        const profile = await CompanyProfile.create(req.body);
        res.status(201).json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllCompanyProfiles = async (req, res) => {
    try {
        const profiles = await CompanyProfile.findAll();
        res.json(profiles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateCompanyProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const [updated] = await CompanyProfile.update(req.body, {
            where: { Company_ID: id },
        });
        if (updated) {
            const updatedProfile = await CompanyProfile.findOne({ where: { Company_ID: id } });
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
            where: { Company_ID: id },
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
