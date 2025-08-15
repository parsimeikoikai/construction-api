const express = require("express");
const router = express.Router();
const { param } = require("express-validator");
const validate = require("../middleware/validate");
const auth = require("../middleware/auth");
const { Project, Milestone, Bid } = require("../models");
const { body } = require('express-validator');

router.post(
  "/:projectId",
  auth(),
  [
    param("projectId").isInt().withMessage("Project ID must be an integer"),
    body("title").isString().notEmpty().withMessage("Title is required"),
    body("description").optional().isString(),
  ],
  validate,
  async (req, res) => {
    const { projectId } = req.params;
    const { title, description } = req.body;

    const project = await Project.findByPk(projectId);
    if (!project) return res.status(404).json({ message: "Project not found" });

    // Access control: only homeowner can create milestones
    if (req.user.role === "Homeowner" && project.homeownerId !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    // If you also want contractors to create milestones under certain conditions:
    if (req.user.role === "Contractor") {
      const hasBid = await Bid.count({
        where: { projectId, contractorId: req.user.id },
      });
      if (!hasBid) return res.status(403).json({ message: "Forbidden" });
    }

    try {
      const milestone = await Milestone.create({
        projectId,
        title,
        description,
      });

      res.status(201).json(milestone);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);
router.get(
  "/:projectId",
  auth(),
  [param("projectId").isInt()],
  validate,
  async (req, res) => {
    const projectId = req.params.projectId;
    const project = await Project.findByPk(projectId);
    if (!project) return res.status(404).json({ message: "Project not found" });

    // Access rules (same as project show)
    if (req.user.role === "Homeowner" && project.homeownerId !== req.user.id)
      return res.status(403).json({ message: "Forbidden" });
    if (req.user.role === "Contractor") {
      const hasBid = await Bid.count({
        where: { projectId, contractorId: req.user.id },
      });
      if (!hasBid) return res.status(403).json({ message: "Forbidden" });
    }

    const milestones = await Milestone.findAll({
      where: { projectId },
      order: [["createdAt", "ASC"]],
    });
    res.json(milestones);
  }
);

module.exports = router;
