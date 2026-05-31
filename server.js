const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");

const root = __dirname;
const dataDir = path.join(root, "data");
const dbPath = path.join(dataDir, "db.json");
const port = process.env.PORT || 4173;

const menu = [
  {
    id: "portuguesa",
    name: "Pizza Portuguesa",
    category: "tradicional",
    description: "Presunto, ovos, cebola, azeitona e pimentão com bastante mussarela.",
    price: 49.9,
  },
  {
    id: "frango-catupiry",
    name: "Frango com Catupiry",
    category: "especial",
    description: "Frango desfiado temperado, Catupiry cremoso e orégano da casa.",
    price: 54.9,
  },
  {
    id: "calabresa",
    name: "Calabresa Especial",
    category: "tradicional",
    description: "Calabresa fatiada, cebola, mussarela e toque de pimenta biquinho.",
    price: 47.9,
  },
  {
    id: "quatro-queijos",
    name: "Quatro Queijos",
    category: "especial",
    description: "Mussarela, parmesão, gorgonzola e Catupiry em massa artesanal.",
    price: 58.9,
  },
  {
    id: "marguerita",
    name: "Marguerita da Pedra",
    category: "tradicional",
    description: "Tomate fresco, mussarela, manjericão e molho artesanal.",
    price: 45.9,
  },
  {
    id: "chocolate",
    name: "Chocolate com Morango",
    category: "doce",
    description: "Chocolate cremoso, morangos frescos e finalização com leite em pó.",
    price: 51.9,
  },
];

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".json": "application/json; charset=utf-8",
};

async function ensureDb() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(dbPath);
  } catch {
    await fs.writeFile(dbPath, JSON.stringify({ customers: [], orders: [] }, null, 2));
  }
}

async function readDb() {
  await ensureDb();
  return JSON.parse(await fs.readFile(dbPath, "utf-8"));
}

async function writeDb(db) {
  await fs.writeFile(dbPath, JSON.stringify(db, null, 2));
}

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }

  if (!chunks.length) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf-8"));
}

async function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const requestedPath = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  const filePath = path.normalize(path.join(root, requestedPath));

  if (!filePath.startsWith(root)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  try {
    const file = await fs.readFile(filePath);
    res.writeHead(200, { "Content-Type": contentTypes[path.extname(filePath)] || "application/octet-stream" });
    res.end(file);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
}

async function handleApi(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && url.pathname === "/api/health") {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/menu") {
    sendJson(res, 200, { menu });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/orders") {
    const db = await readDb();
    sendJson(res, 200, { orders: db.orders });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/customers") {
    const customer = await readBody(req);
    const db = await readDb();
    const savedCustomer = { id: randomUUID(), ...customer, updatedAt: new Date().toISOString() };
    db.customers.unshift(savedCustomer);
    await writeDb(db);
    sendJson(res, 201, { customer: savedCustomer });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/orders") {
    const payload = await readBody(req);
    const db = await readDb();
    const order = {
      id: `#${String(Date.now()).slice(-5)}`,
      createdAt: new Date().toISOString(),
      status: "received",
      eta: 35,
      ...payload,
    };
    db.orders.unshift(order);
    await writeDb(db);
    sendJson(res, 201, { order });
    return;
  }

  const statusMatch = url.pathname.match(/^\/api\/orders\/([^/]+)\/status$/);
  if (req.method === "PATCH" && statusMatch) {
    const payload = await readBody(req);
    const db = await readDb();
    const order = db.orders.find((item) => item.id === decodeURIComponent(statusMatch[1]));

    if (!order) {
      sendJson(res, 404, { message: "Pedido não encontrado" });
      return;
    }

    order.status = payload.status;
    order.updatedAt = new Date().toISOString();
    await writeDb(db);
    sendJson(res, 200, { order });
    return;
  }

  sendJson(res, 404, { message: "Rota não encontrada" });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.url.startsWith("/api/")) {
      await handleApi(req, res);
      return;
    }

    await serveStatic(req, res);
  } catch (error) {
    sendJson(res, 500, { message: "Erro interno", detail: error.message });
  }
});

server.listen(port, () => {
  console.log(`Pizza na Pedra rodando em http://localhost:${port}`);
});
