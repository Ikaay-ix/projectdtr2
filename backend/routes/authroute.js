const router = require('express').Router()
const { signUp, signIn } = require('../controller/authcontroller')
router.post("/signup", signUp)
router.post("/signin", signIn)

module.exports = router
