const express = require('express')
const {getSuit, getSuitOne, createSuit, deleteSuit, updateSuit } = require('../controller/suitController')
const routesAuth = require('../middleware/routesAuth')

const router = express.Router()

router.use(routesAuth)


router.get('/', getSuit)
router.get('/:id', getSuitOne)
router.post('/', createSuit)
router.delete('/:id', deleteSuit)
router.put('/:id', updateSuit)


module.exports = router
