const express = require('express');
const authRouter = express.Router();
const authController = require("../controllers/auth");


authRouter.post('/signUp', authController.createUser);
authRouter.post('/login', authController.loginUser);
authRouter.get('/logout', authController.logoutUser);

module.exports = authRouter;