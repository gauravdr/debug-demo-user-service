const Joi = require('joi');

const userSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(4).required(),
  name: Joi.string().min(2).max(50).required()
});

const updateUserSchema = Joi.object({
  email: Joi.string(),
  name: Joi.string().min(2).max(50)
}).min(1);

const validateUser = (data) => {
  return userSchema.validate(data);
};

const validateUserUpdate = (data) => {
  return updateUserSchema.validate(data);
};

module.exports = {
  validateUser,
  validateUpdate: validateUserUpdate
};
