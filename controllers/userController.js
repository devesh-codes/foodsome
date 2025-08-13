const userModel = require("../models/userModel");
const bcrypt = require("bcrypt")

const getUserController = async (req, res) => {
  try {
    const userId = req.userId; // Set in middleware

    //  Correct usage of findById
    const user = await userModel.findById(userId); // Hides password

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in get User API",
      error: error.message,
    });
  }
};


const updateUserController = async (req,res)=>{
    try {
        const user = await userModel.findById(req.userId)
        if(!user){
           return res.status(404).send({
                success:false,
                message:"update failed or user not found"
            })
        }
        const {userName, address, phone}  = req.body
        if(userName) user.userName = userName
        if(address) user.address = address
        if(phone) user.phone = phone
        
        await user.save()
        res.status(200).send({
            success:true,
            message:"user updated successfully"
        })
        
    } catch (error) {
            console.log(error)
            res.status(500).send({
                success:false,
                message:"error in update user api"
            })
    }
}


const updatePasswordController = async (req,res)=>{

    try {
        const user = await userModel.findById(req.userId)
        if(!user){
          return res.status(404).send({
            success:false,
            message:"user not found",
            error
          })
        }

        const {oldPassword, newPassword} = req.body
        if(!oldPassword || !newPassword){
          return res.status(500).send({
            success:false,
            message:"please provide old and new password"
          })
        }
        const isMatch = await bcrypt.compare(oldPassword, user.password)
        
                if(!isMatch){
                    return res.status(500).send({
                        success:false,
                        message:"password is incorrect"
                    })
                }
       
         const hashPassword =   await  bcrypt.hash(newPassword, 10)
         user.password = hashPassword
         await user.save()
         res.status(200).send({
          success:false,
          message:"password updated successfully"
         })
    } catch (error) {
      console.log(error)
      res.status(500).send({
        success:false,
        message:"Error in update password api",
        error
      })
    }
}

const resetPasswordController = async (req,res)=>{
    try {
     const {email, newPassword, answer} = req.body
      if(!email || !newPassword ||!answer){
        return res.status(400).send({
          success:false,
          message:"provide all fields"
        })
      }
      const user = await userModel.findOne({email, answer})
      if(!user){
        return res.status(500).send({
          success:false,
          message:"error in reset password api"
        })
      }
      var salt = bcrypt.genSaltSync(10);
      const hashPassword = await bcrypt.hash(newPassword, salt)
      user.password = hashPassword
      await user.save()
      res.status(200).send({
        success:false,
        message:"password reset successfully",
        user
      })
    } catch (error) {
      console.log(error)
      res.status(500).send({
        success:false,
        message:"error in reset password api"
      })
    }
}



const deleteUserController = async (req,res)=>{
    try {
      await userModel.findByIdAndDelete(req.params.id)
      res.status(200).send({
        success:true,
        message:"User deleted successfully"
      })
    } catch (error) {
      console.log(error)
      res.status(500).send({
        success:false,
        message:"error in delete user api"
      })
    }
}
module.exports = { deleteUserController,getUserController ,updateUserController, updatePasswordController , resetPasswordController};
