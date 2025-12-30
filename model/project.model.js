const mongoose = require("mongoose");

const projectSchema = mongoose.Schema({

    projectName:{
        type:String,
        require:true
    },
    clientName:{
        type:String,
        require:true
    },
    estimateRate:{
        type:Number,
        require:true
    },
    finalDate:{
        type: String,
        require:true
    }

});

const project = new mongoose.model("project", projectSchema);
module.exports= project;