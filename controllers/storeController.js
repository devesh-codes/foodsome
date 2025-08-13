const storeModel = require("../models/storeModel")

const createStoreController = async (req,res)=>{
        try {
            const {title, imageUrl, foods, time, pickup, delivery, isOpen,logoUrl,rating,ratingCount,storeCode } = req.body
            if(!title){
                return res.status(500).send({
                    success:false,
                    message:"provide title(required) fields"
                })
            }
            const newStore =  new storeModel({title, imageUrl, foods, time, pickup, delivery, isOpen,logoUrl,rating,ratingCount,storeCode })
            await newStore.save()
            res.status(201).send({
                success:true,
                message:"store created successfully"
            })
        } catch (error) {
            console.log(error)
            res.status(500).send({
                success:false,
                message:"error in create store api"
            })
        }
}

const getAllStores = async (req,res)=>{
    try {
        const stores = await storeModel.find({})
        if(!stores){
            return res.status(404).send({
                success:false,
                message:"no stores available"
            })
        }
        res.status(200).send({
            success:true,
            totalStores: stores.length,
            stores
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in get store api"
        })
    }
}

const getStoreById  = async (req,res)=>{
    try {
        const storeId = req.params.id
        if(!storeId){

           return res.status(404).send({
                success:false,
                message:"Store not found"
            })
        }
        const store =  await storeModel.findById(storeId)
        if(!store){

           return res.status(404).send({
                success:false,
                message:"Store not found"
            })
        }
        res.status(200).send({
            success:true,
            store
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Error in getstore by id api"
        })
    }
}

const deleteStoreById = async (req,res)=>{
    try {
        await storeModel.findByIdAndDelete(req.params.id)
        res.status(200).send({
            success:true,
            message:"store deleted successfully"
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in delete store api "
        })
    }
}


module.exports = {createStoreController, getAllStores, getStoreById, deleteStoreById}