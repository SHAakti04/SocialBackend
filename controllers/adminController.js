
const User = require('../models/User')
const Post = require('../models/Post')
const Message = require('../models/Message')

exports.dashboard = async (req, res) => {
  const users = await User.countDocuments()
  const posts = await Post.countDocuments()
  const messages = await Message.countDocuments()

  res.json({ users, posts, messages })
}

exports.getUsers = async (req, res) => {
  res.json(await User.find())
}

exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id)
  res.json({ message: 'User deleted' })
}

exports.getPosts = async (req, res) => {
  res.json(await Post.find().populate('user'))
}

exports.deletePost = async (req, res) => {
  await Post.findByIdAndDelete(req.params.id)
  res.json({ message: 'Post removed' })
}
