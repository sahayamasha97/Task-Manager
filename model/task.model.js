const mongoose = require("mongoose");

const taskSchema = mongoose.Schema({

    employeeName:{
        type:String,
        required:true
    },
     projectTitle:{
        type:String,
        required:true
    },
     taskDescription:{
        type:String,
        required:true
    },
     taskStatus:{
        type:String,
        required:true
    },
     dueDate:{
        type:String,
        required:true
    }
    

})

const task = mongoose.model("task", taskSchema);
module.exports= task;