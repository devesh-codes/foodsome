const express = require("express")
const authMiddleware = require("../middlewares/authMiddleware")
const { createFoodController , getAllFood, getFoodById,getFoodByStore, updateFoodController,placeOrderController,  deleteFoodController} = require("../controllers/foodController")

const router = express.Router()



router.post("/create", authMiddleware, createFoodController)
router.get("/getAll", getAllFood)
router.get("/getFood/:id", getFoodById)
router.get("/getFoodByStore/:id", getFoodByStore)

router.put("/update/:id", updateFoodController)
router.delete("/delete/:id", deleteFoodController)
router.post("/placeOrder", authMiddleware, placeOrderController)

module.exports = router