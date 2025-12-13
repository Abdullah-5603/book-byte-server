const express = require('express');
const User = require('../database/models/user.model');
const { validateUserSchema } = require('../utils/validate');
const { allowedQueryParams, allowedRouteParams } = require('../middleware/middleware');

const router = express.Router();

/**
 * Create user
 */
router.post(
    '/',
    allowedQueryParams(null),
    async (req, res) => {
        const validationError = validateUserSchema(req.body);
        if (validationError)
            return res.status(400).json({ error: true, message: validationError });

        const id = await User.create(req.body);
        const user = await User.findById(id);
        res.status(201).json(user);
    }
);

/**
 * Get users (optional email filter)
 */
router.get(
    '/',
    allowedQueryParams(['email']),
    async (req, res) => {
        if (req.query.email) {
            const user = await User.findByEmail(req.query.email);
            if (!user)
                return res.status(404).json({ error: 'User not found' });
            return res.json(user);
        }

        const users = await User.findAll();
        res.json(users);
    }
);

/**
 * Get user by ID
 */
router.get(
    '/:id',
    allowedRouteParams(['id']),
    allowedQueryParams(null),
    async (req, res) => {
        const user = await User.findById(req.params.id);
        if (!user)
            return res.status(404).json({ error: 'User not found' });
        res.json(user);
    }
);

/**
 * Update user
 */
router.put(
    '/:id',
    allowedRouteParams(['id']),
    allowedQueryParams(null),
    async (req, res) => {
        const validationError = validateUserSchema(req.body);
        if (validationError)
            return res.status(400).json({ error: true, message: validationError });

        const affected = await User.update(req.params.id, req.body);
        res.json({ updated: affected });
    }
);

/**
 * Delete user
 */
router.delete(
    '/:id',
    allowedRouteParams(['id']),
    allowedQueryParams(null),
    async (req, res) => {
        const affected = await User.delete(req.params.id);
        res.json({ deleted: affected });
    }
);

module.exports = router;
