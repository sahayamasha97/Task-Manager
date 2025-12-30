const taskModel= require("../model/task.model");

const createTask = async(req, res)=>{

    const {employeeName, projectTitle, taskDescription, taskStatus, dueDate}= req.body;

    try{
        if( !employeeName ||  !projectTitle || !taskDescription || !taskStatus || !dueDate){
            return res.status(400).json({message:"All fields are required!"});
        }

        const newTask = new taskModel({
            employeeName,
            projectTitle,
            taskDescription,
            taskStatus,
            dueDate

        });

        await newTask.save();
        res.status(201).json({message: "Task created Successfully!"});

    }
    catch(err){
         res.status(500).json(err);
    }
};

const getallTasks = async (req, res) => {
    try{
        const task = await taskModel.find();
        res.status(200).json(task);
    }catch(err){
        res.status(500).json({message: "Tasks Fetching Failed"});
    }
};

const getTaskbyId = async (req, res) => {
    const { id } = req.params;
    try{
        const task = await taskModel.findById(id);

        if(!task){
            return res.status(404).json({message: "Task Not Found"});
        }
        res.status(200).json(task);
    }catch(err){
        res.status(500).json({message: "Task Fetching Failed"});
    }
};

const updateTask = async (req, res) => {
    const { id } = req.params;
    try{
        const updatedTask = await taskModel.findByIdAndUpdate(id, req.body,
            {new: true}
        );
        res.status(200).json({message: "Task information updated"});
    }catch(err){
        res.status(500).json({message: "Task Updation Failed"});
    }
};

const deleteTask = async (req, res) => {
    const { id } = req.params;
    try{
        await taskModel.findByIdAndDelete(id);
        res.status(200).json({message: "Task is Deleted"});
    }catch(err){
        res.status(500).json({message: "Task Deletion is Failed"});
    }
}




module.exports= {createTask, getTaskbyId, getallTasks, updateTask, deleteTask};
