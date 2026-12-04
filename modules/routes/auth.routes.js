import express from 'express';
import validate from "../../middleware/validate.js";
import {signUpSchema, loginSchema} from "../schemas/auth.schema.js"
import {createUser, loginUser, verifyEmail} from '../controllers/auth.controller.js';

const router = express.Router()

router.post('/signup', validate(signUpSchema), createUser)
router.post('/login', validate(loginSchema), loginUser)
router.post('/verify-email/:token', verifyEmail)

export default router