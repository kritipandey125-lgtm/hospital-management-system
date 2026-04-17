const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor");

// Add doctor
router.post("/add", async (req, res) => {
    try {
        const doctor = new Doctor(req.body);
        await doctor.save();
        res.json({ message: "Doctor added", data: doctor });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all doctors
router.get("/", async (req, res) => {
    try {
        const doctors = await Doctor.find();
        res.json(doctors);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;