import express from 'express';
import validate from "../../../middleware/validate.js";
import {signUpSchema, loginSchema} from "../schemas/auth.schema.js"
import {createUser, loginUser} from '../controller/user.controller.js';

const router = express.Router()

router.post('/signup', validate(signUpSchema), createUser)
router.post('/login', validate(loginSchema), loginUser)

export default router