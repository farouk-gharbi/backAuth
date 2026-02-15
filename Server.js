const express = require('express')
const ConnectDB = require('./Config/ConnectDB')
const userRouter = require('./Routes/User')

const app=express()

require('dotenv').config()


ConnectDB()

app.use(express.json())

app.use('/api/user',userRouter)

app.listen(process.env.port,console.log(`server is running on port ${process.env.port}`))