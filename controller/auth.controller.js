const userModel = require("../model/user.model");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');



const registerUser = async(req, res)=>{

    const {userId,userName, userEmail, userPassword, userRole}= req.body;

    try{
        
        if(!userName || !userEmail || !userPassword ){
            res.status(400).json({message:"All fields are required!"});
        }

        const checkEmail= await userModel.findOne({userEmail})
        if(!checkEmail){


            const hashedPassword = await bcrypt.hash(userPassword, 10);

            const newUser = new userModel({
                
            userId:1,
            userName,
            userEmail,                      
            userPassword: hashedPassword,
            userRole: "employee"
        });

        await newUser.save();
        res.status(201).json({message: "User Account Created Successfully"});

            
        }

        res.status(400).json({message:"You have account, please login!"});

        
    }
    catch(err){
        res.status(500).json({message:"User registration is failed"});
    }

}


const deleteUser = async(req, res)=>{

    const {id}= req.params;
 try{
    
    const deleteduser = await userModel.findByIdAndDelete(id);
    res.status(200).json({message:"successfully deleted"});
 }
 catch(err){
    res.status(500).json({message:"Account deletion is failed, try again"});
 }

};

//login with token

const loginUser = async (req, res)=>{

    const {userEmail, userPassword} = req.body;

    try{

        const finduser = await userModel.findOne({userEmail});

        if(!finduser){
           return res.status(404).json({message:"Please register first"});
        }

        const checkPassword = await bcrypt.compare(userPassword, finduser.userPassword);

        if(!checkPassword){
            return res.status(401).json({message: "Password Mismatch"});
        }

        const token = jwt.sign(
            {
                useId:finduser._id,
                id: finduser.id,
                name: finduser.userName,
                email: finduser.userEmail,
                role: finduser.userRole

            },
             process.env.key,
             {expiresIn: '24h'}
        )

         res.status(200).json({message: "Login Successful", token: token});

 
    }catch(err){
        res.status(500).json({message:"Login failed"});
    }


}

module.exports= {registerUser, deleteUser,loginUser };