const test = require("node:test");
const assert = require("node:assert");
const { route } = require("../server");

test("lists only the caller's organisation invoices", () => {
  const [status, body] = route({ headers: { "x-user": "alice" }, url: "/invoices" });
  assert.strictEqual(status, 200);
  assert.deepStrictEqual(body.map((i) => i.id), ["inv_1"]);
});

test("rejects anonymous callers", () => {
  assert.strictEqual(route({ headers: {}, url: "/invoices" })[0], 401);
});
test("downloads an invoice by id", () => {
  const [status, body] = route({ headers: { "x-user": "alice" }, url: "/invoices/inv_1" });
  assert.strictEqual(status, 200);
  assert.strictEqual(body.id, "inv_1");
});
