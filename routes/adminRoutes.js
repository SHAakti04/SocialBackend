
const router = require('express').Router()
const auth = require('../middleware/authMiddleware')
const admin = require('../middleware/adminMiddleware')
const ctrl = require('../controllers/adminController')

router.get('/dashboard', auth, admin, ctrl.dashboard)
router.get('/users', auth, admin, ctrl.getUsers)
router.delete('/users/:id', auth, admin, ctrl.deleteUser)

router.get('/posts', auth, admin, ctrl.getPosts)
router.delete('/posts/:id', auth, admin, ctrl.deletePost)

module.exports = router
