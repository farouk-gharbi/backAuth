const express=require('express')
const userRouter= express.Router()
const { adduser, singin } = require('../Controllers/User');
const { validation, validsinup, validsinin } = require('../Middlewares/Validator');
const { isAuth } = require('../Middlewares/isAuth');

userRouter.post('/adduser',validsinup,validation,adduser)

userRouter.post('/singin',validsinin,validation,singin)

userRouter.get('/currentuser',isAuth,(req,res)=>res.send(req.user))


module.exports=userRouter