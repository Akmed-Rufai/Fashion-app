const express = require('express')
const { getSkirt,getSkirtOne,createSkirt,deleteSkirt,updateSkirt } = require('../controller/skirtController')
const routesAuth = require('../middleware/routesAuth')

const router = express.Router()

router.use(routesAuth)


router.get('/', getSkirt)
router.get('/:id', getSkirtOne)
router.post('/', createSkirt)
router.delete('/:id', deleteSkirt)
router.put('/:id', updateSkirt)


module.exports = router
