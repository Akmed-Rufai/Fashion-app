const express = require('express')
const { createAdmin, loginAdmin, getAdmin } = require('../controller/adminController')
const routesAuthAdmin = require('../middleware/routesAuthAdmin')

const router = express.Router()

//login admin
router.post('/login', loginAdmin)

//create admin
router.post('/signup', createAdmin)

router.use(routesAuthAdmin)
router.get('/one', getAdmin)

// router.delete('/:id', deleteUser)




module.exports = router