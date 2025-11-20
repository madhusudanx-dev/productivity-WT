const mongoose = require('mongoose');

const visitorSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add a visitor name'],
        },
        purpose: {
            type: String,
            required: [true, 'Please add a purpose'],
        },
        date: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Visitor', visitorSchema);
