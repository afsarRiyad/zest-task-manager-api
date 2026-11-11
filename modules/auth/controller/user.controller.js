import sendEmail from "../../../services/email.services.js"
import AppError from "../../../utils/AppError.js"
import User from "../models/user.model.js"

const createUser = async (req, res, next) =>{
   try {
     const { name, email, password, confirmPassword, terms } = req.body

     const existingUser = await User.findOne({email})
     if(existingUser){
      return next(new AppError('An account with this email already exists', 400))
     }
     const newUser = await User.create({
        name,
        email,
        password,
        confirmPassword,
        terms
     })
   
     res.status(200).json({
        success: true,
        message: "user created successfully",
        data: {
         name,
         email
        }
     })
     sendEmail(newUser)
   } catch (error) {
     next(error)
   }
}

const loginUser = async (req, res, next) => {
   try {
      const {email, password } = req.body
      const existingUser = await User.findOne({email})
      if(!existingUser){
       return  next(new AppError("User not found", 404));
      }
      if(existingUser.password !== password){
         return next(new AppError("email or password is invalid", 401));
      }
      res.status(200).json({
         success: true,
         message: 'login successful',
      })
   } catch (error) {
      next(error)
  
   }
}

export {createUser, loginUser};