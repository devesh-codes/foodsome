const express = require("express")
const authMiddleware = require("../middlewares/authMiddleware")
const {createStoreController, getAllStores, getStoreById, deleteStoreById} = require('../controllers/storeController')
const router = express.Router()



router.post("/create", authMiddleware, createStoreController)
router.get("/getStore", getAllStores)
router.get("/getStore/:id", getStoreById)
router.delete("/deleteStore/:id", authMiddleware, deleteStoreById)


module.exports = router