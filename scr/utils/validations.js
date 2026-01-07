import joi from "joi";


class Validation {
    constructor() {}

    registerSchema = joi.object({
        username: joi.string().alphanum().required(),
        email: joi.string().email(),
        password: joi.string().pattern(new RegExp('^[a-zA-Z0-9]{6,20}$')).required()
    })

    loginSchema = joi.object({
        username: joi.string().alphanum().required(),
        password: joi.string().pattern(new RegExp('^[a-zA-Z0-9]{6,20}$')).required()
    })

}

export default new Validation()