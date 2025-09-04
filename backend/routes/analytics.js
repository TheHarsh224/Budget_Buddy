const express = require('express');
const { query, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const Expense = require('../models/Expense');

const router = express.Router();

router.use(auth);

// GET /api/analytics/monthly?year=2025
router.get(
  '/monthly',
  [query('year').isInt({ min: 1970 }).toInt()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const year = req.query.year;
    try {
      const pipeline = [
        { $match: { userId: require('mongoose').Types.ObjectId(req.user.id), date: { $gte: new Date(`${year}-01-01`), $lt: new Date(`${year + 1}-01-01`) } } },
        { $group: {
            _id: { month: { $month: '$date' }, type: '$type' },
            total: { $sum: '$amount' }
        }},
        { $group: {
            _id: '$_id.month',
            totals: { $push: { k: '$_id.type', v: '$total' } }
        }},
        { $project: {
            month: '$_id',
            income: { $ifNull: [{ $arrayElemAt: [ { $filter: { input: '$totals', as: 't', cond: { $eq: ['$$t.k', 'income'] } } }, 0 ] }, { v: 0 } ] },
            expense: { $ifNull: [{ $arrayElemAt: [ { $filter: { input: '$totals', as: 't', cond: { $eq: ['$$t.k', 'expense'] } } }, 0 ] }, { v: 0 } ] }
        }},
        { $project: { month: 1, income: '$income.v', expense: '$expense.v', _id: 0 } },
        { $sort: { month: 1 } }
      ];
      const results = await Expense.aggregate(pipeline);
      return res.json(results);
    } catch (err) {
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

// GET /api/analytics/by-category?from=&to=
router.get(
  '/by-category',
  [
    query('from').optional().isISO8601().toDate(),
    query('to').optional().isISO8601().toDate()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const match = { userId: require('mongoose').Types.ObjectId(req.user.id) };
      if (req.query.from || req.query.to) {
        match.date = {};
        if (req.query.from) match.date.$gte = new Date(req.query.from);
        if (req.query.to) match.date.$lte = new Date(req.query.to);
      }
      const pipeline = [
        { $match: match },
        { $group: { _id: { category: '$category', type: '$type' }, total: { $sum: '$amount' } } },
        { $group: { _id: '$_id.category', totals: { $push: { k: '$_id.type', v: '$total' } } } },
        { $project: { category: '$_id', income: { $ifNull: [{ $arrayElemAt: [ { $filter: { input: '$totals', as: 't', cond: { $eq: ['$$t.k', 'income'] } } }, 0 ] }, { v: 0 } ] }, expense: { $ifNull: [{ $arrayElemAt: [ { $filter: { input: '$totals', as: 't', cond: { $eq: ['$$t.k', 'expense'] } } }, 0 ] }, { v: 0 } ] } } },
        { $project: { _id: 0, category: 1, income: '$income.v', expense: '$expense.v' } },
        { $sort: { category: 1 } }
      ];
      const results = await Expense.aggregate(pipeline);
      return res.json(results);
    } catch (err) {
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

module.exports = router;


