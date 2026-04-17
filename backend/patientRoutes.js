const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");

// Add patient
router.post("/add", async (req, res) => {
    try {
        const patient = new Patient(req.body);
        await patient.save();
        res.json({ message: "Patient added", data: patient });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all patients
router.get("/", async (req, res) => {
    try {
        const patients = await Patient.find();
        res.json(patients);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;