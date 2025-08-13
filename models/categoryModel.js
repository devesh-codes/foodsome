const mongoose = require("mongoose")

const categorySchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:[true, "category title is required"]
        },
        imageUrl:{
            type:String,
            default:"https://www.creativefabrica.com/wp-content/uploads/2020/02/11/Food-Logo-Graphics-1-71-580x386.jpg"
        }
    },
    {timestamps:true}
)

module.exports = mongoose.model("categories" ,categorySchema)
  