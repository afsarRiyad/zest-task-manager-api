import User from "../models/auth.model.js"
import bcrypt from "bcrypt";
import sendEmail from './../../utils/email.service.js';
import AppError from "../../utils/AppError.js";

const createUser = async (req, res, next) =>{
   try {
     const { name, email, password, confirmPassword, terms } = req.body

     const existingUser = await User.findOne({email})
     if(existingUser){
      return next(new AppError('An account with this email already exists', 400))
     }
     const hash = bcrypt.hashSync(password, 10);
     const newUser = await User.create({
        name,
        email,
        password: hash,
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
      const passwordMatch = await bcrypt.compare(password, existingUser.password);
      if(!passwordMatch){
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