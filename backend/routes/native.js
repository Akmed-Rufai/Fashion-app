const express = require('express')
const {getNative, getNativeOne, createNative, deleteNative, updateNative } = require('../controller/nativeController')
const routesAuth = require('../middleware/routesAuth')

const router = express.Router()

router.use(routesAuth)


router.get('/', getNative)
router.get('/:id', getNativeOne)
router.post('/', createNative)
router.delete('/:id', deleteNative)
router.put('/:id', updateNative)


module.exports = router