    const express = require('express');
    const app = express()
    const dotenv = require("dotenv")
    const cors = require("cors")
    const morgan = require("morgan");
    const connectDb = require("./config/db");
    const router = require('./routes/authRoutes');
    const userRouter = require("./routes/userRoutes")
    const storeRouter = require("./routes/storeRoutes")
    const catRouter = require("./routes/categoryRoutes")
    const foodRouter = require("./routes/foodRoutes")
    dotenv.config()
    const PORT = process.env.PORT




    connectDb()

    app.use(express.json())
    app.use(cors())
    app.use(morgan("dev"))


    

    app.use("/api/v1/auth", router)
    app.use("/api/v1/user", userRouter )
    app.use("/api/v1/store", storeRouter )
    app.use("/api/v1/category", catRouter )
    app.use("/api/v1/food", foodRouter )
    


    app.get("/", (req,res)=>{
        res.send("server started")
    })








    app.listen(PORT, ()=>{
        console.log("server is listening")
    })
