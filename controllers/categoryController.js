const categoryModel = require("../models/categoryModel")



const createCatController = async (req,res)=>{
        try {
            const  {title, imageUrl} = req.body
            if(!title){
                return res.status(500).send({
                    success:false,
                    message:"provide title"
                })
            }
           const newCategory  = new categoryModel({title, imageUrl})
           await newCategory.save()
           res.status(201).send({
            success:true,
            message:"category created successfully"
           })
        } catch (error) {
            console.log(error)
            res.status(500).send({
                success:false,
                message:"error in create category API"
            })
        }
}



module.exports = {createCatController}