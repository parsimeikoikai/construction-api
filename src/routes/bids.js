const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');
const { Project, Bid } = require('../models');

// POST /bids – Contractor submits a bid on a project
router.post(
  '/',
  auth(),
  roles(['Contractor']),
  [
    body('projectId').isInt(),
    body('price').isFloat({ gt: 0 }).toFloat(),
    body('estimatedDuration').trim().isLength({ min: 1 })
  ],
  validate,
  async (req, res) => {
    const { projectId, price, estimatedDuration } = req.body;
    const project = await Project.findByPk(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (project.homeownerId === req.user.id) return res.status(400).json({ message: 'Cannot bid on your own project' });

    const bid = await Bid.create({
      projectId,
      price,
      estimatedDuration,
      contractorId: req.user.id
    });
    res.status(201).json(bid);
  }
);

module.exports = router;
