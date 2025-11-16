const express = require('express')
const { likes, unlikes } = require('../controller/likeController')
const routesAuth = require('../middleware/routesAuth')

const router = express.Router()

router.use(routesAuth)

router.put('/', likes)
router.delete('/', unlikes)


module.exports = router






