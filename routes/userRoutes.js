
const router = require('express').Router()
const auth = require('../middleware/authMiddleware')
const User = require('../models/User')


router.get('/', auth, async (req, res) => {
  try {
    const me = await User.findById(req.user.id)

    const users = await User.find({
      _id: { $ne: req.user.id }, 
      friends: { $ne: req.user.id } 
    }).select('name avatar')

    res.json(users)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to load users' })
  }
})


router.get('/me', auth, async (req, res) => {
  const user = await User.findById(req.user.id)
    .populate('friends', 'name avatar')
    .populate('friendRequests', 'name avatar')

  res.json(user)
})


router.put('/profile', auth, async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    req.body,
    { new: true }
  )
  res.json(user)
})


router.get('/friends', auth, async (req, res) => {
  const user = await User.findById(req.user.id)
    .populate('friends', 'name avatar')

  res.json(user.friends)
})


router.post('/request/:id', auth, async (req, res) => {
  const target = await User.findById(req.params.id)

  if (!target.friendRequests.includes(req.user.id)) {
    target.friendRequests.push(req.user.id)
    await target.save()
  }

  res.json({ message: 'Friend request sent' })
})


router.post('/accept/:id', auth, async (req, res) => {
  const user = await User.findById(req.user.id)
  const sender = await User.findById(req.params.id)

  user.friendRequests = user.friendRequests.filter(
    id => id.toString() !== req.params.id
  )

  user.friends.push(sender._id)
  sender.friends.push(user._id)

  await user.save()
  await sender.save()

  res.json({ message: 'Friend added' })
})

router.get('/notifications', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('friendRequests', 'name')
      .populate('friends', 'name')

    const notifications = []

    // Friend Requests
    user.friendRequests.forEach(u => {
      notifications.push({
        type: 'request',
        text: `${u.name} sent you a friend request`
      })
    })

    // Friends Added (last 5 for demo)
    user.friends.slice(-5).forEach(u => {
      notifications.push({
        type: 'friend',
        text: `You are now friends with ${u.name}`
      })
    })

    res.json(notifications.reverse())
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to load notifications' })
  }
})

module.exports = router
