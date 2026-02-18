const express = require("express")
const app =express()

app.use(express.json())

app.use("/api/auth",require("./routes/authRoutes"))

//for protect routes
app.use("/api/user",require("./routes/userRoutes"))

module.exports = app