import Payment from "../models/Payment.js";

export const addPayment = async (req, res) => {
  const payment = await Payment.create({
    ...req.body,
    user: req.userId
  });
  res.json(payment);
};

export const getMyPayments = async (req, res) => {
  const payments = await Payment.find({ user: req.userId });
  res.json(payments);
};

export const updatePayment = async (req, res) => {
  const updated = await Payment.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

export const deletePayment = async (req, res) => {
  await Payment.findByIdAndDelete(req.params.id);
  res.json({ message: "Payment deleted" });
};
