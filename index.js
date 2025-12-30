const express= require("express");
const dbConnection = require("./config/dbConnection");
const app = express();
const cors = require("cors");
app.use(cors());
app.use(express.json());
require("dotenv").config();
const userRouter = require("./routes/user.routes");
const projectRouter = require("./routes/project.routes");
const taskRouter = require("./routes/task.routes");

app.use(userRouter);
app.use(projectRouter); 
app.use(taskRouter);     


dbConnection();
app.listen(process.env.port, ()=>{
    console.log("Server is running on: ", process.env.port);
    
})

