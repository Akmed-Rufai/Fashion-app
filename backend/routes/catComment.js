const express = require('express')
const routesAuth = require('../middleware/routesAuth')
const { getComments, postComments } = require('../controller/catReviewController')

const router = express.Router()

router.use(routesAuth)

router.post('/', getComments)

// router.delete('/:id', deleteUser)

router.post('/', postComments)


module.exports = router