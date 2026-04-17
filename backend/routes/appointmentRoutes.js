const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

// Book appointment
router.post("/add", async (req, res) => {
    try {
        const appointment = new Appointment(req.body);
        await appointment.save();
        res.json({ message: "Appointment booked", data: appointment });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all appointments
router.get("/", async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .populate("patientId")
            .populate("doctorId");

        res.json(appointments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;