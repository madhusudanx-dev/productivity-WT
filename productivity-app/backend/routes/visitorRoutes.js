const express = require('express');
const router = express.Router();
const {
    getVisitors,
    createVisitor,
} = require('../controllers/visitorController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getVisitors).post(protect, createVisitor);

module.exports = router;
