import Order from "../models/Order.js";

export const getOrdersByStore = async (req, res) => {
  const orders = await Order.find({ storeId: req.params.storeId })
    .sort({ createdAt: -1 });

  res.json(orders);
};

export const updateOrderStatus = async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  res.json(order);
};