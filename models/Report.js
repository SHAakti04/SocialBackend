const mongoose = require('mongoose')

const reportSchema = new mongoose.Schema({
  reportedBy: String,
  reason: String,
  targetId: String
}, { timestamps: true })

module.exports = mongoose.model('Report', reportSchema)
