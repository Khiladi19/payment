import Payment from "../models/Payment.js";

export const getAllPayments = async (req, res) => {
  const query = {};

  Object.keys(req.query).forEach(key => {
    query[key] = new RegExp(req.query[key], "i");
  });

  const data = await Payment
    .find(query)
    .populate("user", "username email");

  res.json(data);
};
