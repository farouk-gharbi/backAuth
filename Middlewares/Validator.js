const { body ,validationResult } = require('express-validator');

exports.validsinup=[
    body('email','wrong email format').isEmail,
    body('password','wrong password format').isLength({min:8})
]


exports.validsinin=[
    body('email','wrong email format').isEmail,
    body('password','wrong password format').isLength({min:8})

]

exports.validation=(req,res,next)=>{
    const errors=validationResult(req)

    if (!errors.isEmpty()) {
        return res.status(400).send(errors)
    }
    next()
}