const mongoose = require('mongoose'); // Import mongoose for MongoDB interaction
const userSchema = new mongoose.Schema({
  name: { type: String}, // Name field of type String
  age: Number, // Age field of type Number
  createdAt: { type: Date, default: Date.now }, // Auto-set the creation date
});

const User = mongoose.model('User', userSchema);

module.exports = User;