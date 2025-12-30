const express = require("express");
const router = express.Router();
const {createProject, getallProjects, getProjectbyId, updateProject, deleteProjects}= require("../controller/project.controller");

router.post("/create/projects", createProject);                                //  http://localhost:8888/project/create
router.get("/all/projects", getallProjects)
router.get("/single/projects/:id", getProjectbyId);
router.put("/update/projects/:id", updateProject);
router.delete("/delete/projects/:id", deleteProjects);


module.exports= router;
    