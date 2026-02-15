const User = require('../Models/User')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.adduser=async(req,res)=>{
    try {
        const {name,email,password}=req.body

       const found = await User.findOne({email})

       if (found) {
            return res.status(400).send({errors: [{msg:"Email already exists"}]})
       }
       const accountuser =new User(req.body)

        const saltRounds = 10;
        const salt = bcrypt.genSaltSync(saltRounds);
        const hashedpassword = bcrypt.hashSync(password, salt);

        accountuser.password= hashedpassword

        accountuser.save()

        const payload={ id:accountuser._id }

        var token = jwt.sign(payload, process.env.Privatekey);  

        res.status(200).send({errors:[{msg:"account created ",accountuser,token}]})

    } catch (error) {
        res.status(500).send({errors :[{msg: "failed connect"}]})
    }
}

exports.singin=async(req,res)=>{
    try {
        const {email,password}=req.body
        const found =await User.findOne({email})
        
        if (!found) {
            return res.status(400).send({errors:[{msg: "wrong email"}]})
        }
        const matched= bcrypt.compareSync(password, found.password);

        if(!matched){
             return res.status(400).send({errors:[{msg: "wrong password"}]})
        }
        const payload={ id:found._id }

        var token = jwt.sign(payload, process.env.Privatekey);  

        res.status(200).send({errors:[{msg:"hello user",found,token}]})

    } catch (error) {
        res.status(500).send({errors :[{msg: "failed connect"}]})
    }
}