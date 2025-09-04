const express = require('express');
const { body, query, param, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const Expense = require('../models/Expense');

const router = express.Router();

// All routes protected
router.use(auth);

// POST /api/expenses : create
router.post(
  '/',
  [
    body('description').isString().trim().notEmpty().escape(),
    body('amount').isFloat({ gt: 0 }).toFloat(),
    body('category').isString().trim().notEmpty().escape(),
    body('type').isIn(['expense', 'income']),
    body('date').optional().isISO8601().toDate()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const expense = await Expense.create({
        userId: req.user.id,
        description: req.body.description,
        amount: req.body.amount,
        category: req.body.category,
        type: req.body.type,
        date: req.body.date || new Date()
      });
      
      // Emit real-time update
      const io = req.app.get('io');
      if (io) {
        io.emit('expense:created', { userId: req.user.id, expense });
      }
      
      return res.status(201).json(expense);
    } catch (err) {
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

// GET /api/expenses : list with optional filters
router.get(
  '/',
  [
    query('from').optional().isISO8601().toDate(),
    query('to').optional().isISO8601().toDate(),
    query('category').optional().isString().trim().escape()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const filter = { userId: req.user.id };
      if (req.query.category) {
        filter.category = req.query.category;
      }
      if (req.query.from || req.query.to) {
        filter.date = {};
        if (req.query.from) filter.date.$gte = new Date(req.query.from);
        if (req.query.to) filter.date.$lte = new Date(req.query.to);
      }
      const expenses = await Expense.find(filter).sort({ date: -1, _id: -1 });
      return res.json(expenses);
    } catch (err) {
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

// PUT /api/expenses/:id : update owned expense
router.put(
  '/:id',
  [
    param('id').isMongoId(),
    body('description').optional().isString().trim().notEmpty().escape(),
    body('amount').optional().isFloat({ gt: 0 }).toFloat(),
    body('category').optional().isString().trim().notEmpty().escape(),
    body('type').optional().isIn(['expense', 'income']),
    body('date').optional().isISO8601().toDate()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const expense = await Expense.findOne({ _id: req.params.id, userId: req.user.id });
      if (!expense) {
        return res.status(404).json({ message: 'Not found' });
      }
      ['description', 'amount', 'category', 'type', 'date'].forEach((k) => {
        if (req.body[k] !== undefined) expense[k] = req.body[k];
      });
      await expense.save();
      
      // Emit real-time update
      const io = req.app.get('io');
      if (io) {
        io.emit('expense:updated', { userId: req.user.id, expense });
      }
      
      return res.json(expense);
    } catch (err) {
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

// DELETE /api/expenses/:id : delete owned expense
router.delete(
  '/:id',
  [param('id').isMongoId()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const result = await Expense.deleteOne({ _id: req.params.id, userId: req.user.id });
      if (result.deletedCount === 0) {
        return res.status(404).json({ message: 'Not found' });
      }
      
      // Emit real-time update
      const io = req.app.get('io');
      if (io) {
        io.emit('expense:deleted', { userId: req.user.id, expenseId: req.params.id });
      }
      
      return res.status(204).send();
    } catch (err) {
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

module.exports = router;


