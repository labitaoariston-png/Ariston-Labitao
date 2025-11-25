const Item = require("../models/itemModel");

exports.getAllItems = (req, res) => {
  res.json(Item.getAllItems());
};

exports.getItem = (req, res) => {
  const item = Item.getItemById(parseInt(req.params.id));
  item ? res.json(item) : res.status(404).json({ message: "Item not found" });
};

exports.addItem = (req, res) => {
  const newItem = {
    id: Date.now(),
    name: req.body.name,
    status: req.body.status || "available"
  };
  Item.addItem(newItem);
  res.status(201).json(newItem);
};

exports.updateItem = (req, res) => {
  const updatedItem = Item.updateItem(parseInt(req.params.id), req.body);
  updatedItem
    ? res.json(updatedItem)
    : res.status(404).json({ message: "Item not found" });
};

exports.deleteItem = (req, res) => {
  const deleted = Item.deleteItem(parseInt(req.params.id));
  deleted
    ? res.json({ message: "Item deleted" })
    : res.status(404).json({ message: "Item not found" });
};
