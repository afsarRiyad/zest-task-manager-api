import User from "../models/auth.model.js"
import bcrypt from "bcrypt";
import sendEmail from './../../utils/email.service.js';
import AppError from "../../utils/AppError.js";
import otpGenerator from 'otp-generator'
import jwt from "jsonwebtoken";

const createUser = async (req, res, next) =>{
   try {
     const { name, email, password, confirmPassword, terms } = req.body

     const existingUser = await User.findOne({email})
     if(existingUser){
      return next(new AppError('An account with this email already exists', 400))
     }
     const hash = bcrypt.hashSync(password, 10);

     const otp = otpGenerator.generate(6, { upperCaseAlphabets: false, specialChars: false, lowerCaseAlphabets : false });
     
          
     const newUser = await User.create({
        name,
        email,
        password: hash,
        confirmPassword,
        otp,
        terms,
        role
     })
   
      let token = jwt.sign({email}, process.env.JWT_SECRET, {expiresIn: '1h'})

     res.status(200).json({
        success: true,
        message: "user created successfully! Please check your email for the verification code.",
        data: {
         name,
         email,
         role,
         accessToken
        }
     })
     sendEmail({email, name, otp, token})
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
      let {id, name, role} = existingUser
      let accessToken = jwt.sign(
         {id, name, role},
         process.env.JWT_SECRET,
         {expiresIn: '1d'}
      )
      res.status(200).json({
         success: true,
         message: 'login successful',
         data: {
            accessToken
         }
      })
   } catch (error) {
      next(error)
  
   }
}

const verifyEmail = async (req, res, next) => {
   try {
      const {token} = req.params
      const {otp} = req.body
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      const {email} = decoded
      const user = await User.findOne({email}).select('+otp')
      if(!user){
         return next(new AppError("User not found", 404));
      }
      if(user.otp !== otp){
         return next(new AppError("Invalid verification code", 400));
      }
      user.isVerified = true;
      user.otp = undefined;
      await user.save();
      res.status(200).json({
         success: true,
         message: "Email verified successfully"
      });
   } catch (error) {
      next(error)
      console.log(error);
      
   }
}

export {createUser, loginUser, verifyEmail};