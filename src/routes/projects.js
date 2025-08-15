const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');
const { Project, Bid, Milestone } = require('../models');

// POST /projects – Homeowner creates a project
router.post(
  '/',
  auth(),
  roles(['Homeowner']),
  [
    body('title').trim().isLength({ min: 3 }),
    body('description').trim().isLength({ min: 5 }),
    body('location').trim().isLength({ min: 2 })
  ],
  validate,
  async (req, res) => {
    const project = await Project.create({
      title: req.body.title,
      description: req.body.description,
      location: req.body.location,
      homeownerId: req.user.id
    });
    res.status(201).json(project);
  }
);

// GET /projects/:id – details + related bids (access control)
router.get(
  '/:id',
  auth(),
  [param('id').isInt()],
  validate,
  async (req, res) => {
    const project = await Project.findByPk(req.params.id, {
      include: [
        { model: Bid, as: 'bids', include: [{ association: Bid.associations.contractor, attributes: ['id','name'] }] },
        { model: Milestone, as: 'milestones' }
      ]
    });
    if (!project) return res.status(404).json({ message: 'Not found' });

    // Access rules:
    // - Homeowner: only their own project
    // - Contractor: only if they have at least one bid on the project
    // - ProjectManager: any
    if (req.user.role === 'Homeowner' && project.homeownerId !== req.user.id)
      return res.status(403).json({ message: 'Forbidden' });
    if (req.user.role === 'Contractor') {
      const hasBid = await Bid.count({ where: { projectId: project.id, contractorId: req.user.id } });
      if (!hasBid) return res.status(403).json({ message: 'Forbidden' });
    }
    res.json(project);
  }
);

module.exports = router;
