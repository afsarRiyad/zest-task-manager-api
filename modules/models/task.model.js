import mongoose from "mongoose";
import { required } from "zod/mini";

const taskSchema = new mongoose.Schema({
    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    task:{
        type:String,
        required:true
    },
    note:{
        type:String,
        maxlength:600
    },
    category:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
    },
    priority:{
        type:String,
        enum:[ "high", "medium", "low"],
        default:"medium"
    },
     image:{
        type:String,
     },
   scheduledAt:{
        type:Date,
        required:true
    },
    isCompleted:{
        type:Boolean,
        default:false
    }
}, {timestamps:true})

const Task = mongoose.model('Task', taskSchema)

export default Task;