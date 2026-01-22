
const Message = require('../models/Message')

// ✅ Send message
exports.sendMessage = async (req, res) => {
  const msg = await Message.create({
    sender: req.user.id,
    receiver: req.body.receiver,
    message: req.body.message
  })
  res.json(msg)
}

// ✅ Get messages with selected friend
exports.getMessages = async (req, res) => {
  const { userId } = req.query

  const messages = await Message.find({
    $or: [
      { sender: req.user.id, receiver: userId },
      { sender: userId, receiver: req.user.id }
    ]
  }).populate('sender receiver', 'name')

  res.json(messages)
}

