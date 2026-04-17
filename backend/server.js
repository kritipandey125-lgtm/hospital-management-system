require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const patientRoutes = require("./routes/patientRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes"); // 👈 ADD HERE

const app = express();

app.use(cors());
app.use(express.json());

app.use("/patients", patientRoutes);
app.use("/doctors", doctorRoutes);
app.use("/appointments", appointmentRoutes); // 👈 ADD HERE

mongoose.connect("mongodb://127.0.0.1:27017/hms")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
    res.send("Hospital Management System Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});