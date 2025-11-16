const express = require('express')
const {getImages, createImages, 
    deleteImage, getImagesID,
    getImagesUSer, createComments,
    updateImage,
    } = require('../controller/adminUpControlller')
const routesAuthAdmin = require('../middleware/routesAuthAdmin')
const routesAuth = require('../middleware/routesAuth')

const router = express.Router()

// router.use(routesAuthAdmin)
// router.use(routesAuth)

// router.post('/', createImages)
// router.get('/', getImages)
// router.get('/one', getImagesID)
// router.get('/:id', getImagesUSer)
// router.delete('/:id', deleteImage)
// router.put('/:id', createComments)
// router.put('/update/:id', updateImage)
// router.get('/:id', getComments)

// Public routes (anyone or users)
router.use(routesAuth) // only routes that require logged-in users

// Admin-only routes
router.post('/', routesAuthAdmin, createImages)
router.get('/one', routesAuthAdmin, getImagesID)
router.delete('/:id', routesAuthAdmin, deleteImage)
router.put('/:id', routesAuthAdmin, createComments)
router.put('/update/:id', routesAuthAdmin, updateImage)

// Routes accessible by both (optional)
router.get('/', getImages) // if you want anyone to see all uploads
router.get('/:id', routesAuth, getImagesUSer) // user or admin


module.exports = router