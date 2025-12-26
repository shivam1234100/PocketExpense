const mongoose = require('mongoose');

const expenseSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    amount: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Food', 'Transport', 'Entertainment', 'Health', 'Education', 'Other'],
        default: 'Other'
    },
    paymentMethod: {
        type: String,
        required: true,
        enum: ['Cash', 'Card', 'UPI'],
        default: 'Cash'
    },
    date: {
        type: Date,
        default: Date.now
    },
    description: {
        type: String
    }
}, {
    timestamps: true
});

const Expense = mongoose.model('Expense', expenseSchema);

module.exports = Expense;
