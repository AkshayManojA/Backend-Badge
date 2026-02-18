const jwt = require("jsonwebtoken")

const protect = (req,res,next)=>{
    const authHeader =req.headers.authorization;

// chechk if token exists
    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(401).json({message:"Not authorized"}) 
    }
//Extract the token
    const token = authHeader.split(" ")[1];
    try {
        //verify the token
        const decoded = jwt.verify(token,process.env.JWT_SECRET)

        //attach user info to request
        req.user = decoded
        
        //allow the request
        next()   

    } catch (error) {
        res.status(401).json({message:"Invalid token"})
    }
}

module.exports = protect;