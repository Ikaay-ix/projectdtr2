const router = require('express').Router()
const { createPost, getPosts, getPostById, updatePostById, deletePostById } = require('../controller/postcontroller')
router.post("/posts", createPost)
router.get("/posts", getPosts)
router.get("/posts/:id", getPostById)
router.put("/posts/:id", updatePostById)
router.delete("/posts/:id", deletePostById)

module.exports = router