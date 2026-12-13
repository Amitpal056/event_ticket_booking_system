// Validates the session cookie and attaches its JWT claims to the request.
const jwt = require("jsonwebtoken");

const authMiddleware = (req,res,next) =>{
    try{
        const token = req.cookies?.token;
        if(!token) {
            return res.status(401).json({
                success : false,
                message : "Credentials not matched"
        })
        }
        const user = jwt.verify(token,process.env.SECRET);
        req.user = user;
        next();
    }catch(error){
        return res.status(401).json({
            success : false,
            message : "Not authorized"
        })
    }
}

module.exports = authMiddleware;
