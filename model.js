// Temporary mock data (simulating a database)
let items = [
  { id: 1, name: "Laptop", status: "available" },
  { id: 2, name: "Projector", status: "borrowed" },
  { id: 3, name: "Speaker", status: "available" }
];

module.exports = {
  getAllItems: () => items,

  getItemById: (id) => items.find(item => item.id === id),

  addItem: (newItem) => {
    items.push(newItem);
    return newItem;
  },

  updateItem: (id, updatedData) => {
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updatedData };
      return items[index];
    }
    return null;
  },

  deleteItem: (id) => {
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      return items.splice(index, 1);
    }
    return null;
  }
};
