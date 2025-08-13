const mongoose = require("mongoose")


const foodSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:[true, "food title is required"]
        },
        description:{
            type:String,
            required:[true, "description is required"]
        },
        price:{
            type:Number,
            required:[true, "provide price"]
        },
        imageUrl:{
            type:String,
            default:"https://www.creativefabrica.com/wp-content/uploads/2020/02/11/Food-Logo-Graphics-1-71-580x386.jpg"
        },
        foodTags:{
            type:String,
        },
        category:{
            type:String,

        },
        code:{
            type:String,
        },
        isAvailable:{
            type:Boolean,
            default:true
        },
        store:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"store"
        },
        rating:{
            type:Number,
            default:5,
            min:1,
            max:5
        },
        ratingCount:{
            type:String,

        }
    },{timestamps:true}
)


module.exports = mongoose.model("food", foodSchema)