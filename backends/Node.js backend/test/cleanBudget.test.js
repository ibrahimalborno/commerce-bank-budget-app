const assert = require("node:assert/strict");
const test = require("node:test");
const { cleanBudget, InvalidBudget } = require("../lib/cleanBudget");
const { budget } = require("./example");

test("keeps a valid budget as it is", () => {
  assert.deepEqual(cleanBudget(budget()), budget());
});

test("drops fields it doesn't know, such as a full card number", () => {
  const data = budget();
  data.cards[0].number = "4111111111111111";
  data.secret = "x";
  assert.deepEqual(cleanBudget(data), budget());
});

for (const [what, breakIt] of [
  ["more than four card digits", (d) => (d.cards[0].last4 = "41111111")],
  ["an unknown category", (d) => (d.expenses[0].category = "Pets")],
  ["a date that doesn't exist", (d) => (d.expenses[0].date = "2026-02-30")],
  ["a negative price", (d) => (d.expenses[0].price = -5)],
  ["a price that isn't a number", (d) => (d.expenses[0].price = "5")],
  ["a due day past 31", (d) => (d.bills[0].dueDay = 32)],
  ["a missing list", (d) => delete d.goals],
]) {
  test(`rejects ${what}`, () => {
    const data = budget();
    breakIt(data);
    assert.throws(() => cleanBudget(data), InvalidBudget);
  });
}
