     const validateSignup = (req,res,next)=>{
        const {name,email,password} = req.body;


        if (!name || !email || !password){
            return res.status(400).json({message:"All fields are required"});
        }

        //name validate
        const nameRegex = /^[A-Za-z ]+$/

        if(!nameRegex.test(name)){
            return res.status(400).json({message:"Name should contain only letters"})
        }

        //Email validate
        const emailRegex =/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)){
            return res.status(400).json({message:"Invalid email format"})
        }

        //Password validate
        if (password.length<8){
            return res.status(400).json({message:"Password must be at least 8 characters"})
        }

        next()
    }

    module.exports =validateSignup


    
