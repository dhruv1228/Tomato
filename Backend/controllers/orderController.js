const Order = require("../models/Order");
const Cart = require("../models/Cart");

exports.createOrder = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id });

  const total = cart.items.reduce((acc, item) => acc + item.quantity * 100, 0);

  const order = await Order.create({
    user: req.user.id,
    items: cart.items,
    totalPrice: total
  });

  cart.items = [];
  await cart.save();

  res.json(order);
};