const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const { protect } = require('../middleware/authMiddleware');

// Define specific routes FIRST

// @desc    Get monthly insights
// @route   GET /api/expenses/insights
// @access  Private
router.get('/insights', protect, async (req, res) => {
    try {
        const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

        const stats = await Expense.aggregate([
            {
                $match: {
                    user: req.user._id,
                    date: { $gte: startOfMonth }
                }
            },
            {
                $group: {
                    _id: '$category',
                    total: { $sum: '$amount' }
                }
            }
        ]);

        res.json(stats);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Sync Offline Expenses
// @route   POST /api/expenses/sync
// @access  Private
router.post('/sync', protect, async (req, res) => {
    const { expenses } = req.body; // Array of expenses

    if (!expenses || !Array.isArray(expenses)) {
        return res.status(400).json({ message: 'Invalid data' });
    }

    try {
        const createdExpenses = [];
        for (const exp of expenses) {
            const newExp = await Expense.create({
                user: req.user._id,
                ...exp
            });
            createdExpenses.push(newExp);
        }
        res.status(201).json(createdExpenses);
    } catch (error) {
        res.status(500).json({ message: 'Sync failed', error: error.message });
    }
});

// General Routes

// @desc    Get all expenses
// @route   GET /api/expenses
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const expenses = await Expense.find({ user: req.user._id }).sort({ date: -1 });
        res.json(expenses);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Create an expense
// @route   POST /api/expenses
// @access  Private
router.post('/', protect, async (req, res) => {
    const { amount, category, paymentMethod, date, description } = req.body;

    try {
        const expense = new Expense({
            user: req.user._id,
            amount,
            category,
            paymentMethod,
            date,
            description
        });

        const createdExpense = await Expense.create(expense);
        res.status(201).json(createdExpense);
    } catch (error) {
        res.status(400).json({ message: 'Invalid data', error: error.message });
    }
});

// Parameterized Routes LAST

// @desc    Delete expense
// @route   DELETE /api/expenses/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id);

        if (expense) {
            if (expense.user.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'Not authorized' });
            }
            await expense.deleteOne();
            res.json({ message: 'Expense removed' });
        } else {
            res.status(404).json({ message: 'Expense not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
