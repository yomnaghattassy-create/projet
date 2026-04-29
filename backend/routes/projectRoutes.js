const express = require('express');
const router = express.Router();
const { assignTuteurToProject } = require('../controllers/projectController');

// POST /api/admin/assign-tuteur
router.post('/admin/assign-tuteur', assignTuteurToProject);

module.exports = router;
