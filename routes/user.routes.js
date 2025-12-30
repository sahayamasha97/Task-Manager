const express = require("express");
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const {registerUser, deleteUser, loginUser} = require("../controller/auth.controller");

router.post("/register", registerUser);                                // http://localhost:8888/register                 // all users
router.delete("/delete/:id", authMiddleware(["admin"]), deleteUser);                                                      // admin
router.post("/login", loginUser);                                      // http://localhost:8888/login                    // all users


module.exports= router;