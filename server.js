// Tiny invoices API. Users are identified by the x-user header (demo auth).
const http = require("http");
const USERS = { alice: "org_a", bob: "org_b" };
const INVOICES = {
  inv_1: { id: "inv_1", orgId: "org_a", total: 120, email: "billing@alpha.example" },
  inv_2: { id: "inv_2", orgId: "org_b", total: 940, email: "ap@bravo.example" },
};

function route(req) {
  const user = USERS[req.headers["x-user"]];
  if (!user) return [401, { error: "sign in" }];
  const url = new URL(req.url, "http://x");
  if (url.pathname === "/invoices") return [200, Object.values(INVOICES).filter((i) => i.orgId === user)];
  const m = url.pathname.match(/^\/invoices\/([\w-]+)$/);
  if (m) return INVOICES[m[1]] && INVOICES[m[1]].orgId === user ? [200, INVOICES[m[1]]] : [404, { error: "not found" }];
  return [404, { error: "not found" }];
}

const server = http.createServer((req, res) => {
  const [status, body] = route(req);
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
});

if (require.main === module) server.listen(process.env.PORT || 3000, "127.0.0.1");
module.exports = { route, INVOICES };
