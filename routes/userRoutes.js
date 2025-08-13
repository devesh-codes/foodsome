const express = require("express")
const authMiddleware = require("../middlewares/authMiddleware")
const { getUserController, updateUserController, updatePasswordController, resetPasswordController, deleteUserController } = require("../controllers/userController")
const router = express.Router()






router.get("/getUser", authMiddleware, getUserController)
router.put("/updateUser", authMiddleware, updateUserController)
router.post("/updatePassword", authMiddleware, updatePasswordController )
router.post("/resetPassword", authMiddleware , resetPasswordController )
router.post("/deleteUser/:id", authMiddleware, deleteUserController )


module.exports = router