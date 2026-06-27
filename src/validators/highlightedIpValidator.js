const Joi = require("joi");

const id = Joi.number().integer().min(1);
const ipAddress = Joi.string().ip({ version: ["ipv4", "ipv6"] });
const label = Joi.string().trim().max(100).allow("", null);
const notes = Joi.string().trim().max(500).allow("", null);

const createHighlightedIp = Joi.object({
  ip_address: ipAddress.required(),
  label,
  notes
});

const updateHighlightedIp = Joi.object({
  id: id.required(),
  ip_address: ipAddress,
  label,
  notes
}).or("ip_address", "label", "notes");

const deleteHighlightedIp = Joi.object({
  id: id.required()
});

module.exports = {
  createHighlightedIp,
  updateHighlightedIp,
  deleteHighlightedIp
};
