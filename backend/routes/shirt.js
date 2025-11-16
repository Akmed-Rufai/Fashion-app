const express = require('express')
const {getShirt, getShirtOne, createShirt, deleteShirt, updateShirt } = require('../controller/shirtController')
const routesAuth = require('../middleware/routesAuth')

const router = express.Router()

router.use(routesAuth)


router.get('/', getShirt)
router.get('/:id', getShirtOne)
router.post('/', createShirt)
router.delete('/:id', deleteShirt)
router.put('/:id', updateShirt)


module.exports = router

