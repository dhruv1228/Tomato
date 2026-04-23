const Cart = require("../models/Cart");

exports.addToCart = async (req, res) => {
  const { food, quantity } = req.body;

  let cart = await Cart.findOne({ user: req.user.id });

  if (!cart) {
    cart = await Cart.create({
      user: req.user.id,
      items: [{ food, quantity }]
    });
  } else {
    cart.items.push({ food, quantity });
    await cart.save();
  }

  res.json(cart);
};

exports.getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate("items.food");
  res.json(cart);
};