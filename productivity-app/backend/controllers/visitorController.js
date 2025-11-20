const asyncHandler = require('express-async-handler');
const Visitor = require('../models/visitorModel');

// @desc    Get all visitors
// @route   GET /api/visitors
// @access  Private (or Public depending on requirement, making it Private for now)
const getVisitors = asyncHandler(async (req, res) => {
    const visitors = await Visitor.find({});
    res.status(200).json(visitors);
});

// @desc    Log a visitor
// @route   POST /api/visitors
// @access  Private
const createVisitor = asyncHandler(async (req, res) => {
    const { name, purpose } = req.body;

    if (!name || !purpose) {
        res.status(400);
        throw new Error('Please add name and purpose');
    }

    const visitor = await Visitor.create({
        name,
        purpose,
    });

    res.status(201).json(visitor);
});

module.exports = {
    getVisitors,
    createVisitor,
};
