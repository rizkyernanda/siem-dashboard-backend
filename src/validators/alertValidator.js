const Joi = require("joi");
const env = require("../config/env");

const getAlerts = Joi.object({
  page: Joi.number().integer().min(1).required(),
  limit: Joi.number().integer().min(1).max(env.maxPageLimit).required(),
  department: Joi.string().trim().max(100).required(),
  risk: Joi.string().trim().max(50).required()
});

module.exports = {
  getAlerts
};
