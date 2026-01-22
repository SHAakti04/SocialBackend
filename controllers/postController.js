const Post = require('../models/Post')

exports.createPost = async (req, res) => {
  const post = await Post.create({
    user: req.user.id,
    content: req.body.content
  })
  res.json(post)
}

exports.getPosts = async (req, res) => {
  const posts = await Post.find()
    .populate('user', 'name')
    .populate('comments.user', 'name')  
  res.json(posts)
}

exports.likePost = async (req, res) => {
  const post = await Post.findById(req.params.id)

  const index = post.likes.indexOf(req.user.id)
  if (index === -1) post.likes.push(req.user.id)
  else post.likes.splice(index, 1)

  await post.save()
  res.json(post)
}

exports.addComment = async (req, res) => {
  const post = await Post.findById(req.params.id)

  post.comments.push({
    text: req.body.text,
    user: req.user.id   // ObjectId ref
  })

  await post.save()

  const updatedPost = await Post.findById(post._id)
    .populate('comments.user', 'name')   

  res.json(updatedPost)
}

