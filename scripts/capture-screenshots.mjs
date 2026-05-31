import { createRequire } from "node:module";
import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const runtimeNodeModules =
  process.env.CODEX_NODE_MODULES ||
  "C:\\Users\\Marcus\\.cache\\codex-runtimes\\codex-primary-runtime\\dependencies\\node\\node_modules";
const require = createRequire(path.join(runtimeNodeModules, "runtime-entry.js"));
const { chromium } = require("playwright");
const outDir = path.join(root, "assets", "screenshots");
await fs.mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });

async function screenshot(name) {
  await page.screenshot({ path: path.join(outDir, `${name}.png`), fullPage: true });
}

await page.goto("http://localhost:4173", { waitUntil: "networkidle" });
await screenshot("01-home");

await page.getByRole("button", { name: "Cardápio" }).click();
await page.waitForTimeout(500);
await screenshot("02-cardapio");

await page.getByRole("button", { name: "Adicionar" }).first().click();
await page.getByRole("button", { name: "Carrinho" }).click();
await page.waitForTimeout(500);
await screenshot("03-carrinho");

await page.getByRole("button", { name: "Finalizar pedido" }).click();
await page.fill("#checkoutName", "Ana Souza");
await page.fill("#checkoutPhone", "(11) 99999-9999");
await page.fill("#checkoutAddress", "Rua das Oliveiras, 120");
await page.fill("#checkoutNotes", "Sem cebola e entregar na portaria.");
await page.waitForTimeout(500);
await screenshot("04-checkout");

await page.getByRole("button", { name: "Confirmar pedido" }).click();
await page.waitForTimeout(600);
await screenshot("05-acompanhamento");

await page.getByRole("button", { name: "Painel" }).click();
await page.waitForTimeout(500);
await screenshot("06-painel");

await browser.close();
