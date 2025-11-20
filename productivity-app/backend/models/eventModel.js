const mongoose = require('mongoose');

const eventSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        title: {
            type: String,
            required: [true, 'Please add a title'],
        },
        start: {
            type: Date,
            required: [true, 'Please add a start date'],
        },
        end: {
            type: Date,
            required: [true, 'Please add an end date'],
        },
        type: {
            type: String,
            enum: ['work', 'personal', 'other'],
            default: 'work',
        },
        priority: {
            type: String,
            enum: ['high', 'medium', 'low'],
            default: 'medium',
        },
        color: {
            type: String,
            default: '#3b82f6', // blue-500
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Event', eventSchema);
