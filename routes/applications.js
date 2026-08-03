const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

// APPLY FOR A JOB (Protected + Upload Resume)
router.post("/apply", auth, upload.single("resume"), async (req, res) => {
  try {
    const { jobId } = req.body;
    if (!req.file) return res.status(400).json({ message: "Resume file is required" });

    const newApplication = new Application({
      applicant: req.user.id,
      job: jobId,
      resumeUrl: req.file.path
    });

    await newApplication.save();
    res.status(201).json({ message: "Application submitted successfully!", application: newApplication });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET MY APPLICATIONS (Protected)
router.get("/my-applications", auth, async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user.id }).populate("job");
    res.json(applications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;