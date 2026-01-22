const User = require('../models/User')

exports.getUsers = async (req, res) => {
  res.json(await User.find())
}
exports.getFriends = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('friends', 'name avatar')

    res.json(user.friends)
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch friends' })
  }
}