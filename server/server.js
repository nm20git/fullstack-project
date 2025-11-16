require("dotenv").config()
const express = require("express")
const cors = require("cors")
const corsOptions = require("./config/corsOptions")
const connectDB = require("./config/dbConn")
const  mongoose  = require("mongoose")
const app = express()
connectDB()

const PORT = process.env.PORT || 1000

app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))

app.get("/", (req, res) => {
    res.send("hello")
})

app.use("/api/products", require("./routes/productRout"))
app.use("/api/auth", require("./routes/authRoutes"))
app.use("/api/basket", require("./routes/basketRout"))

mongoose.connection.once('open', () => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
})

mongoose.connection.on('error', err => {
    console.log(err)
})