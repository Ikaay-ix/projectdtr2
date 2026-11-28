const mongoose = require('mongoose')
const postSchema = new mongoose.Schema({
    title:{ type: String },
    body: { type: String},
    imageUrl: { type: String, required: true, unique: true },
    author: { type: String, required: true, unique: true },
    createdAt: { type: Date, default: Date.now },
})

const Post = mongoose.model('Post', postSchema)

module.exports = Post