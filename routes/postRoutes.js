const router = require('express').Router()
const auth = require('../middleware/authMiddleware')
const { createPost, getPosts,likePost,addComment } = require('../controllers/postController')

router.get('/', getPosts)
router.post('/', auth, createPost)
router.put('/:id/like', auth, likePost)
router.post('/:id/comment', auth, addComment)


module.exports = router
