const Restaurant = require("../models/Restaurant");

exports.getAll = async (req, res) => {
  const data = await Restaurant.find();
  res.json(data);
};

exports.create = async (req, res) => {
  const restaurant = await Restaurant.create(req.body);
  res.json(restaurant);
};