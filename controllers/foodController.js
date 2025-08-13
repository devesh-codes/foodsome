const foodModel = require("../models/foodModel")
const orderModel = require("../models/orderModel")



const createFoodController = async (req,res)=>{
    try {
        const {title, description, price, imageUrl, foodTags, category, code,isAvailable, store, rating} = req.body
        if(!title || !description || !price || !store){
            return res.status(500).send({
                success:false,
                message:"provide all fields"
            })
        }
        const newFood = foodModel({
            title, description, price, imageUrl, foodTags, category, code,isAvailable, store, rating
        })

        await newFood.save()
        res.status(201).send({
            success:true,
            message:"New Food item created and added",
            newFood
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in create food api"
        })
    }
}

const getAllFood = async (req,res)=>{
    try {
        const Foods =   await foodModel.find({})
        if(!Foods){
            res.status(404).send({
                success:false,
                message:"not food available"
            })
        }
        res.status(200).send({
            success:true,
            Foods
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in get all food api",
            error
        })
    }
}

const getFoodById = async (req,res) =>{
    try {
        const foodId = req.params.id
        if(!foodId){
            res.status(404).send({
                success:false,
                message:"no food found"
            })
        }
      const foods =  await foodModel.findById(foodId)
        res.status(200).send({
            success:true,
            foods
        })
    } catch (error) {
        res.status(500).send({
            success:false,
            message:"error in get food by id API"
        })
    }
}



const getFoodByStore = async (req,res) =>{
    try {
        const storeId = req.params.id
        if(!storeId){
            res.status(404).send({
                success:false,
                message:"no food found"
            })
        }
      const foods =  await foodModel.find({store:storeId})
        res.status(200).send({
            success:true,
            foods
        })
    } catch (error) {
        res.status(500).send({
            success:false,
            message:"error in get food by store id API"
        })
    }
}

const updateFoodController = async (req,res)=>{
    try {
        const foodId = req.params.id
        if(!foodId){
            return res.status(404).send({
                success:false,
                message:"Please provide food id"
            })
        }
        const food = await foodModel.findById(foodId)
        if(!food){
            return res.status(404).send({
                success:false,
                message:"no food found"
            })
        }
        const {title, description, price, imageUrl, foodTags, category, code,isAvailable, store, rating} = req.body

        const updatedFood  = await foodModel.findByIdAndUpdate(foodId,{title, description, price, imageUrl, foodTags, category, code,isAvailable, store, rating}, {new:true})

        res.status(200).send({
            success:true,
            message:"food updated successfully"
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in update food api"
        })
    }
}


const deleteFoodController = async (req,res)=>{
    try {
            const foodId = req.params.id
            if(!foodId){
                res.status(404).send({
                    success:false,
                    message:'please provide food id'
                })
            }
            await foodModel.findByIdAndDelete(foodId)
            res.status(200).send({
                success:true,
                message:"food item deleted"
            })
    } catch (error) {
        res.status(500).send({
            success:false,
            message:"error in delete food api"
        })
    }
}



const placeOrderController = async (req,res)=>{
    try {
        const {cart,payment} = req.body
        let total = 0
        cart.map((i)=>{
            total += i.price
        })
        const newOrder = new orderModel({
            foods:cart,
            payment:total,
            buyer: req.params.id
        })
        res.status(200).send({
            success:true,
            message:"order placed",
            newOrder
        })
        await newOrder.save()
    } catch (error) {
        res.status(500).send({
            success:false,
            message:"error in place order api"
        })
    }
}
module.exports = {placeOrderController,createFoodController, deleteFoodController, getAllFood, getFoodById, getFoodByStore, updateFoodController}


