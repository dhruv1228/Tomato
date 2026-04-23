const Reservation = require("../models/Reservation");

exports.create = async (req, res) => {
  const reservation = await Reservation.create({
    ...req.body,
    user: req.user.id
  });

  res.json(reservation);
};

exports.getAll = async (req, res) => {
  const data = await Reservation.find({ user: req.user.id });
  res.json(data);
};