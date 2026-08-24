const express = require('express');
const {handleCreateUrl , handleGetVisitUrl} = require('../controllers/url.js')
const router = express.Router();

router.post('/' , handleCreateUrl);

router.get('/analytics/:shortId', handleGetVisitUrl)

module.exports = router;