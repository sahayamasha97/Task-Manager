const projectModel = require("../model/project.model");

const createProject = async(req, res)=>{

    const {projectName, clientName, estimateRate, finalDate}= req.body;

    try{
        if( !projectName ||  !clientName || !estimateRate || !finalDate){
            return res.status(400).json({message:"All fields are required!"});
        }

        const newProject = new projectModel({
            projectName,
            clientName,
            estimateRate,
            finalDate

        });

        await newProject.save();
        res.status(201).json({message: "Project created Successfully!"});

    }
    catch(err){
         res.status(500).json(err);
    }
};

const getallProjects = async (req, res) => {
    try{
        const Projects = await projectModel.find();
        res.status(200).json(Projects);
    }catch(err){
        res.status(500).json({message: "Projects Fetching Failed"});
    }
};

const getProjectbyId = async (req, res) => {
    const { id } = req.params;
    try{
        const Project = await projectModel.findById(id);

        if(!Project){
            return res.status(404).json({message: "Project Not Found"});
        }
        res.status(200).json(Project);
    }catch(err){
        res.status(500).json({message: "Project Fetching Failed"});
    }
};

const updateProject = async (req, res) => {
    const { id } = req.params;
    try{
        const updatedProject = await projectModel.findByIdAndUpdate(id, req.body,
            {new: true}
        );
        res.status(200).json({message: "Project information updated"});
    }catch(err){
        res.status(500).json({message: "Project Updation Failed"});
    }
};

const deleteProjects = async (req, res) => {
    const { id } = req.params;
    try{
        await projectModel.findByIdAndDelete(id);
        res.status(200).json({message: "Projects Deleted"});
    }catch(err){
        res.status(500).json({message: "Projects Deletion Failed"});
    }
}



module.exports= {createProject, getallProjects, getProjectbyId, updateProject, deleteProjects};