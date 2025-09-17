const express = require('express')
const router = express.Router()
const userController = require('../controller/userController')
const authMiddleware = require('../middleware/auth')


// get user profile
router.get('/profile',authMiddleware,userController.getprofile)

// update user profile
router.put('/profile', authMiddleware, userController.updateProfile)

// get user statistics
router.get('/stats',authMiddleware, userController.getUserStatus)

module.exports = router