
const Sweet = require('../models/Sweet');

exports.addSweet = async (req, res) => {
  try {
    const { name, category, price, quantity } = req.body;
    const sweet = await Sweet.create({ name, category, price, quantity });
    res.status(201).json(sweet);
  } catch (err) {
    res.status(400).json({ message: 'Bad request', error: err.message });
  }
};

exports.getSweets = async (req, res) => {
  const sweets = await Sweet.findAll();
  res.json(sweets);
};

exports.searchSweets = async (req, res) => {
  const { name, category, priceMin, priceMax } = req.query;
  const where = {};
  if (name) where.name = name;
  if (category) where.category = category;
  if (priceMin) where.price = { ...(where.price||{}), $gte: Number(priceMin) };
  if (priceMax) where.price = { ...(where.price||{}), $lte: Number(priceMax) };
  const sweets = await Sweet.findAll({ where });
  res.json(sweets);
};

exports.updateSweet = async (req, res) => {
  const { id } = req.params;
  const sweet = await Sweet.findByPk(id);
  if (!sweet) return res.status(404).json({ message: 'Not found' });
  await sweet.update(req.body);
  res.json(sweet);
};

exports.deleteSweet = async (req, res) => {
  const { id } = req.params;
  const sweet = await Sweet.findByPk(id);
  if (!sweet) return res.status(404).json({ message: 'Not found' });
  await sweet.destroy();
  res.json({ message: 'Deleted' });
};

exports.purchase = async (req, res) => {
  const { id } = req.params;
  const sweet = await Sweet.findByPk(id);
  if (!sweet) return res.status(404).json({ message: 'Not found' });
  if (sweet.quantity <= 0) return res.status(400).json({ message: 'Out of stock' });
  sweet.quantity = sweet.quantity - 1;
  await sweet.save();
  res.json(sweet);
};

exports.restock = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  const sweet = await Sweet.findByPk(id);
  if (!sweet) return res.status(404).json({ message: 'Not found' });
  sweet.quantity = sweet.quantity + (Number(quantity) || 0);
  await sweet.save();
  res.json(sweet);
};
