const express = require('express');
const router = express.Router(); // ✅ This is correct

const { register, login } = require('../controllers/authController.js'); // ✅ destructuring both functions

router.post('/register', register); // ✅ Both are functions
router.post('/login', login);

module.exports = router;