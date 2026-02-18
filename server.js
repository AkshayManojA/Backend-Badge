const app = require("./app")
const mongoose =require("mongoose")
require("dotenv").config()


mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("DB connected"))
.catch((error)=>{
    console.error("MongoDB connection failed",error);
    process.exit(1)
})

app.listen(process.env.PORT,()=>{
    console.log("Server running ")
}) 