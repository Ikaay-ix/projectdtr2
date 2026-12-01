require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 5001
const { connectDB } = require('./config/db')
connectDB()
const cors = require('cors')
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));
app.use(express.json())
const postRoutes = require('./routes/postRoute')
const authRoutes = require('./routes/authroute')
app.use('/', postRoutes)
app.use('/auth', authRoutes)

app.listen(port, () => {
    console.log(`Server is running on ${port}`)
})