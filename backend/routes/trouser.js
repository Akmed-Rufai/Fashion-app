const express = require('express')
const {getTrouser,getTrouserOne, createTrouser, deleteTrouser, updateTrouser} = require('../controller/trouserController')
const routesAuth = require('../middleware/routesAuth')

const router = express.Router()

router.use(routesAuth)


router.get('/', getTrouser)
router.get('/:id', getTrouserOne)
router.post('/', createTrouser)
router.delete('/:id', deleteTrouser)
router.put('/:id', updateTrouser)


module.exports = router
