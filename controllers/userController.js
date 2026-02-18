const User = require("../models/user")

exports.getProfile = async (req,res)=>{
    try {
        //Find user by Id from token
        const user = await User.findById(req.user.id).select("name email");

        if(!user){
            return res.status(400).json({message:"User not found"})

        }

        //Send welcome message with name and email
        res.json({
            message:`Welcome back  ${user.name} ` ,
            email:user.email
        })
    } catch (error) {
        res.status(500).json({message:"Server error "})
    }
}