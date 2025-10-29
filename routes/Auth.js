const express = require('express');
const authRouter = express.Router();
const authController = require("../controllers/auth");


authRouter.post('/register', authController.createUser);
authRouter.post('/login', authController.loginUser);
authRouter.get('/logout', authController.logoutUser);
authRouter.get('/me', authController.getMe);

module.exports = authRouter;