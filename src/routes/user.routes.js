const express = require('express');
const User = require('../database/models/user.model');
const { validateUserSchema } = require('../utils/validate');
const { allowedParams } = require('../middleware/middleware');
const router = express.Router();

// Create user
router.post('/',
  allowedParams(null),
  async (req, res) => {
  try {
    const validationError = await validateUserSchema(req.body);
    if (validationError) return res.status(400).json({ error: true, message: validationError });
    const id = await User.create(req.body);
    const user = await User.findById(id);
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all users
router.get('/',
  allowedParams(null),
  async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single user
router.get('/:id',
  allowedParams(['id'], { required: true }),
  async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update user
router.put('/:id', 
  allowedParams(['id'], { required: true }),
  async (req, res) => {
  try {
    const validationError = await validateUserSchema(req.body);
    if (validationError) return res.status(400).json({ error: true, message: validationError });
    const affected = await User.update(req.params.id, req.body);
    res.json({ updated: affected });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete user
router.delete('/:id',
  allowedParams(['id'], { required: true }),
  async (req, res) => {
  try {
    const affected = await User.delete(req.params.id);
    res.json({ deleted: affected });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
