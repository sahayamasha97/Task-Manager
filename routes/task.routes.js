const express = require("express");
const router = express.Router();
const {createTask, getTaskbyId, getallTasks, updateTask, deleteTask} = require("../controller/task.controller");

router.post("/create/task", createTask);          // http://localhost:8888/create/task
router.get("/get/task/:id", getTaskbyId);             // http://localhost:8888/get/task
router.get("/get/all/tasks",getallTasks);         // http://localhost:8888/get/all/tasks
router.put("/update/task/:id",updateTask);            // http://localhost:8888/update/task
router.delete("/delete/task/:id", deleteTask);        // http://localhost:8888/delete/task


module.exports= router;