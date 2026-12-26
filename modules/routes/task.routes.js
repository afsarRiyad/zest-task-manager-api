import validate from "../../middleware/validate.js";
import express from 'express'
import taskSchema, { updateTaskSchema } from "../schemas/task.schema.js";
import { createTaskController, deleteTaskController, getAllTaskController, searchTaskController, updateTaskController } from "../controllers/task.controller.js";
import adminMiddleware from "../../middleware/adminMiddleware.js";
import upload from "../../config/multer.js";

const router = express.Router()

// create task route 
router.post('/create/task',adminMiddleware, upload.single('image'), validate(taskSchema), createTaskController)

// get all task route 
router.get('/all-task', getAllTaskController )
 
//  task update route 
router.patch('/update/task/:id',validate(updateTaskSchema), updateTaskController )

// task delete route 
router.delete('/delete/task/:id', deleteTaskController)

// search task route 
router.get('/search/task/search',adminMiddleware, searchTaskController)

export default router;