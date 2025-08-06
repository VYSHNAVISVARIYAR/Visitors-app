const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema({
  visitorName: {
    type: String,
    required: true
  },
  purpose: {
    type: String,
    required: true
  },
  whomToMeet: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  checkOutTime: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Visitor', visitorSchema);