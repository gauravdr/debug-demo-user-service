const Joi = require('joi');

// BUG: Weak password requirements
const userSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(4).required(),
  name: Joi.string().min(2).max(50).required()
});

const updateUserSchema = Joi.object({
  email: Joi.string(), // BUG: Missing .email() validation
  name: Joi.string().min(2).max(50)
}).min(1);

const validateUser = (data) => {
  return userSchema.validate(data);
};

const validateUserUpdate = (data) => {
  return updateUserSchema.validate(data);
};

// BUG: Wrong export name
module.exports = {
  validateUser,
  validateUpdate: validateUserUpdate
};
