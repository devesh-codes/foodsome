const JWT = require("jsonwebtoken")
require("dotenv").config();
const jwt_secret = process.env.SECRET_KEY





module.exports = async (req,res,next)=>{
    try {
        const token = req.headers["authorization"].split(" ")[1]
        JWT.verify(token, jwt_secret, (err, decode)=>{
            if(err){
                return res.status(500).send({
                    success:false,
                    message:"verification failed"
                })
            }else{
               req.userId = decode.id;
                next()
            }
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"you are not allowed",
            error
        })
    }
}