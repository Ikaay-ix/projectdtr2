const Post = require('../models/postmodel')
const createPost = async (req, res) => {
    try {
        const newPost = new Post(req.body)
        const savedPost = await newPost.save()
        res.status(201).json({msg:"post created", user: savedPost})
    }catch (err) {
        res.status(400).json({error: err.message})
    }
}

const getPosts = async (req, res) => {
  try {
    const posts = await Post.find(); // Get all post
    res.status(200).json(posts); // Send back the post
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id); // Find post by MongoDB ID
    res.status(200).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updatePostById = async (req, res) => {
  try {
    const updated = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updated); // Return updated user
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deletePostById = async (req, res) => {
  try {
    const deleted = await Post.findByIdAndDelete(req.params.id); // Delete post by ID
    res.status(200).json(deleted); // Return deleted user
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createPost, getPosts, getPostById, updatePostById, deletePostById }