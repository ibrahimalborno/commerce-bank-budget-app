/** A small valid budget for the tests. */
exports.budget = () => ({
  budgetLimit: 3000,
  limits: {
    Rent: 900,
    Shopping: 200,
    Transport: 0,
    Food: 400,
    Utilities: 0,
    Entertainment: 100,
  },
  expenses: [
    {
      id: "e1",
      seller: "Corner Market",
      price: 12.34,
      category: "Food",
      date: "2026-12-05",
      cardId: "c1",
    },
  ],
  cards: [
    {
      id: "c1",
      name: "Everyday",
      kind: "Debit",
      network: "Visa",
      last4: "4821",
      color: "forest",
    },
  ],
  bills: [
    {
      id: "b1",
      name: "Internet",
      amount: 60,
      dueDay: 27,
      category: "Utilities",
      since: "2026-12",
    },
  ],
  goals: [{ id: "g1", name: "Trip", target: 500, saved: 25 }],
});
