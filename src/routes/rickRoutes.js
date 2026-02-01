const express = require('express');
const router = express.Router();
const rickController = require('../controllers/rickController');

router.get('/buscar', rickController.getCharacters);

module.exports = router;