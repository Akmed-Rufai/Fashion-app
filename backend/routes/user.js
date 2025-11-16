const express = require('express')
const { createUser, loginUser } = require('../controller/userController')

const router = express.Router()

//login user
router.post('/login', loginUser)

// router.delete('/:id', deleteUser)

//create user
router.post('/signup', createUser)


module.exports = router