const mongoose = require('mongoose'); // Import mongoose for MongoDB interaction
const authSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true }, // Required and unique email
    password: { type: String, required: true }, // Required password 
    userid: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Reference to the User model
}, { timestamps: true }); // Automatically add createdAt and updatedAt fields

const Auth = mongoose.model('Auth', authSchema);

module.exports = Auth;