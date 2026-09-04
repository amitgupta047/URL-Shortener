const express = require('express');
const router = express.Router();
const { handleSignUpUser , handleLogInUser
} = require('../controllers/user')


router.post('/' , handleSignUpUser);
router.post('/login' , handleLogInUser)

module.exports = router;