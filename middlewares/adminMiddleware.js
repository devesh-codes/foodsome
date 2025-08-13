const userModel = require("../models/userModel")

module.exports =async (req,res, next)=>{
    try {
        const user = await userModel.findById(req.body._id)
        if(user.userType !== "admin"){
            return res.status(401).send({
                success:false,
                message:"only admin"
            })
        }else{
            next()
        }
    } catch (error) {
        res.status(500).send({
            success:false,
            message:"Un-authorized access",
            error
        })
    }
}