const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    userId:{
        type:Number,
        require:true
    },
    userName: {
        type: String,
        require: true
    },
    userEmail: {
        type: String,
        require: true
    },
    userPassword: {
        type: String,
        require: true
    },
    userRole:{
        type: String,
        require: true
    }


})

const users = new mongoose.model("user", userSchema);
module.exports = users;