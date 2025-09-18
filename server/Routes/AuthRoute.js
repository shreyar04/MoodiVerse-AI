const { Signup, Login,Logout } = require('../Controllers/AuthController.js')
const { userVerification } = require('../Middlewares/AuthMiddleware.js')
const router = require('express').Router()

router.post('/admin',userVerification)
router.post('/signup', Signup) 
router.post('/login', Login)
router.post('/logout',Logout)
router.post('/dashboard', userVerification)

module.exports = router


//Signup & Login are middlewares i.e Authentication Uniqueness Checking   STORED in CONTROLLERS folder