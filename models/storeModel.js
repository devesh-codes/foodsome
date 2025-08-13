const mongoose = require("mongoose")

const storeSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:[true, "Title is required"]
        },
        imageUrl:{
            type:String
        },
        foods:{
            type:Array,

        },
        time:{
            type:String
        },
        pickup:{
            type:Boolean,
            default:true
        },
        delivery:{
            type:Boolean,
            default:true
        },
        isOpen:{
            type:Boolean,
            default:true
        },
        logoUrl:{
            type:String,
        },
        rating:{
            type:Number,
            default:1,
            min:1,
            max:5

        },
        ratingCount:{
            type:String
        },
        storeCode:{
            type:String
        }

    }
    
    ,{timestamps:true}

)



module.exports = mongoose.model("store", storeSchema)