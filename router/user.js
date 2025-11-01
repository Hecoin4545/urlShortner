const express = require('express');
const router = express.Router();
const {handleUserSignin , handleUserSignup , handleGetParticularUser} = require('../controllers/user.js')

router.post('/signup' ,handleUserSignup );

router.post('/signin' , handleUserSignin);

router.get('/me' , handleGetParticularUser)

module.exports = router;