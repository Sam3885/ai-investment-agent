const express = require("express");

const router = express.Router();

const {
    analyzeCompany,
} = require("../services/investmentService");

router.post("/", async (req, res) => {

    try {

        const { company } = req.body;

        if (!company) {
            return res.status(400).json({
                message: "Company name is required"
            });
        }

        const report = await analyzeCompany(company);

        res.json(report);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Something went wrong."
        });

    }

});

module.exports = router;