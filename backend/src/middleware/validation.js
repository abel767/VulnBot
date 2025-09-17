const joi = require('joi')

// validation middleware factory
const validateSchema = (schema) =>{
    return (req,res,next)=>{
        const {error}= schema.validate(req.body)

        if(error){
            return res.status(400).json({
                success: false,
                message: 'validation error',
                details: error.details.map(details => details.message)
            })
        }
        next()
    }
}


// user profile validation schema
const updateProfileSchema = joi.object({
    name: joi.string().min(2).max(50).optional(),
    preferences: joi.object({
        theme: joi.string().valid('light','dark').optional(),
        difficultyLevel: joi.string().valid('beginner','intermediate','advanced').optional()
    }).optional()
})

module.exports = {
    validateSchema,
    updateProfileSchema
}


