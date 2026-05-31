import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const runtimeNodeModules =
  process.env.CODEX_NODE_MODULES ||
  "C:\\Users\\Marcus\\.cache\\codex-runtimes\\codex-primary-runtime\\dependencies\\node\\node_modules";
const require = createRequire(
  path.join(runtimeNodeModules, ".pnpm", "pptxgenjs@4.0.1", "node_modules", "pptxgenjs", "runtime-entry.js"),
);
const pptxgen = require("pptxgenjs");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "Marcus";
pptx.subject = "Sistema web para pizzaria";
pptx.title = "Apresentação - Sistema de Pedidos para Pizzaria";
pptx.company = "Pizza na Pedra";
pptx.lang = "pt-BR";
pptx.theme = {
  headFontFace: "Aptos Display",
  bodyFontFace: "Aptos",
  lang: "pt-BR",
};
pptx.defineLayout({ name: "CUSTOM_WIDE", width: 13.333, height: 7.5 });
pptx.layout = "CUSTOM_WIDE";

const C = {
  bg: "11100E",
  panel: "1B1916",
  panel2: "24211D",
  text: "FFF8EC",
  muted: "CBBFAE",
  red: "C93325",
  gold: "F1B63F",
  green: "4F8F4B",
  line: "3B332C",
};

const img = (...parts) => path.join(process.cwd(), ...parts);
const outDir = path.join(process.cwd(), "outputs", "manual-pizzaria", "presentations", "pizzaria-sistema", "output");
fs.mkdirSync(outDir, { recursive: true });

function addBg(slide) {
  slide.background = { color: C.bg };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.08, fill: { color: C.gold }, line: { color: C.gold } });
}

function addFooter(slide, page) {
  slide.addText("Pizza na Pedra | Sistema de Pedidos", { x: 0.65, y: 7.12, w: 3.2, h: 0.18, fontSize: 7.5, color: C.muted });
  slide.addText(String(page).padStart(2, "0"), { x: 12.3, y: 7.12, w: 0.4, h: 0.18, fontSize: 7.5, color: C.gold, bold: true, align: "right" });
}

function title(slide, kicker, main, sub = "") {
  addBg(slide);
  slide.addText(kicker, { x: 0.65, y: 0.42, w: 3.2, h: 0.25, fontSize: 9.5, color: C.gold, bold: true, margin: 0 });
  slide.addText(main, { x: 0.65, y: 0.72, w: 7.2, h: 0.9, fontSize: 30, color: C.text, bold: true, fit: "shrink", margin: 0 });
  if (sub) {
    slide.addText(sub, { x: 0.67, y: 1.55, w: 6.85, h: 0.72, fontSize: 14, color: C.muted, breakLine: false, fit: "shrink", margin: 0.02 });
  }
}

function card(slide, x, y, w, h, heading, body, accent = C.gold) {
  slide.addShape(pptx.ShapeType.rect, { x, y, w, h, fill: { color: C.panel, transparency: 4 }, line: { color: C.line, transparency: 10 } });
  slide.addShape(pptx.ShapeType.rect, { x, y, w: 0.05, h, fill: { color: accent }, line: { color: accent } });
  slide.addText(heading, { x: x + 0.22, y: y + 0.22, w: w - 0.45, h: 0.35, fontSize: 16, color: C.text, bold: true, margin: 0 });
  slide.addText(body, { x: x + 0.22, y: y + 0.72, w: w - 0.45, h: h - 0.85, fontSize: 11.5, color: C.muted, fit: "shrink", margin: 0.01, breakLine: false });
}

function screenshot(slide, filename, x, y, w, h) {
  slide.addImage({ path: img("assets", "screenshots", filename), x, y, w, h, sizingCrop: true });
  slide.addShape(pptx.ShapeType.rect, { x, y, w, h, fill: { color: "000000", transparency: 100 }, line: { color: "6A5A48", transparency: 5, width: 1 } });
}

{
  const slide = pptx.addSlide();
  slide.background = { color: C.bg };
  slide.addImage({ path: img("assets", "pizza-hero.png"), x: 5.6, y: 0, w: 7.75, h: 7.5, sizingCrop: true });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 7.9, h: 7.5, fill: { color: C.bg, transparency: 8 }, line: { color: C.bg, transparency: 100 } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.16, h: 7.5, fill: { color: C.gold }, line: { color: C.gold } });
  slide.addText("PROJETO WEB", { x: 0.75, y: 0.85, w: 2.8, h: 0.25, fontSize: 11, color: C.gold, bold: true, margin: 0 });
  slide.addText("Sistema de pedidos para pizzaria", { x: 0.72, y: 1.28, w: 6.55, h: 1.8, fontSize: 43, color: C.text, bold: true, fit: "shrink", margin: 0 });
  slide.addText("Uma solução para melhorar o atendimento ao cliente, organizar pedidos e acompanhar o fluxo da cozinha até a entrega.", { x: 0.75, y: 3.38, w: 5.75, h: 0.75, fontSize: 16, color: C.muted, fit: "shrink", margin: 0.01 });
  slide.addShape(pptx.ShapeType.rect, { x: 0.75, y: 4.75, w: 1.95, h: 0.5, fill: { color: C.gold }, line: { color: C.gold } });
  slide.addText("Pizza na Pedra", { x: 0.88, y: 4.88, w: 1.7, h: 0.2, fontSize: 12, color: "1A0F0B", bold: true, align: "center", margin: 0 });
  addFooter(slide, 1);
}

{
  const slide = pptx.addSlide();
  title(slide, "CONTEXTO", "O atendimento manual dificulta a organização nos horários de maior movimento.", "Em pizzarias pequenas, pedidos chegam por balcão, telefone e mensagens. Sem um sistema centralizado, aumentam atrasos, erros e retrabalho.");
  card(slide, 0.72, 2.8, 3.65, 2.15, "Pedidos espalhados", "Anotações em papel ou mensagens separadas dificultam acompanhar quem pediu, o que pediu e em qual etapa está.", C.red);
  card(slide, 4.84, 2.8, 3.65, 2.15, "Cozinha sem fila clara", "A equipe pode perder prioridade dos pedidos, observações do cliente e tempo estimado de preparo.", C.gold);
  card(slide, 8.96, 2.8, 3.65, 2.15, "Cliente sem retorno", "Sem acompanhamento, o cliente precisa perguntar sobre o andamento e a pizzaria perde agilidade no atendimento.", C.green);
  addFooter(slide, 2);
}

{
  const slide = pptx.addSlide();
  title(slide, "PROPOSTA", "O sistema centraliza o pedido do cliente e transforma cada etapa em um fluxo simples.", "A solução foi pensada para ser objetiva: o cliente compra com poucos passos e a pizzaria acompanha tudo em um painel.");
  card(slide, 0.82, 2.85, 3.15, 2.25, "Cliente", "Cadastro, cardápio, carrinho, pagamento e acompanhamento do pedido.", C.gold);
  card(slide, 5.09, 2.85, 3.15, 2.25, "Sistema", "Registra dados, calcula total, salva pedidos e atualiza status.", C.red);
  card(slide, 9.36, 2.85, 3.15, 2.25, "Pizzaria", "Visualiza pedidos por etapa: recebido, em preparo, saiu para entrega e entregue.", C.green);
  slide.addShape(pptx.ShapeType.rect, { x: 4.15, y: 3.88, w: 0.7, h: 0.06, fill: { color: C.gold }, line: { color: C.gold } });
  slide.addShape(pptx.ShapeType.rect, { x: 8.45, y: 3.88, w: 0.7, h: 0.06, fill: { color: C.gold }, line: { color: C.gold } });
  addFooter(slide, 3);
}

{
  const slide = pptx.addSlide();
  title(slide, "COMO FOI FEITO", "O protótipo foi desenvolvido como aplicação web full stack simples e demonstrável.", "A primeira versão usa tecnologias leves para facilitar apresentação, entendimento do código e evolução futura.");
  card(slide, 0.7, 2.85, 2.75, 2.25, "Frontend", "HTML, CSS e JavaScript para telas, carrinho, filtros, checkout e atualização visual.", C.gold);
  card(slide, 3.76, 2.85, 2.75, 2.25, "Backend", "Servidor Node.js puro com API REST para cardápio, clientes e pedidos.", C.red);
  card(slide, 6.83, 2.85, 2.75, 2.25, "Dados", "Arquivo JSON e localStorage para simular persistência sem banco complexo.", C.green);
  card(slide, 9.9, 2.85, 2.75, 2.25, "Demonstração", "Modo demo por URL e prints reais das telas para apresentação do fluxo.", C.gold);
  addFooter(slide, 4);
}

{
  const slide = pptx.addSlide();
  title(slide, "TELA INICIAL", "A home apresenta a proposta do sistema e dá acesso rápido ao cardápio e ao painel.", "O visual segue a identidade da pizzaria: fundo escuro, destaque em amarelo/dourado e imagem de pizza.");
  screenshot(slide, "01-home.png", 0.9, 2.42, 11.5, 3.6);
  addFooter(slide, 5);
}

{
  const slide = pptx.addSlide();
  title(slide, "FLUXO DO CLIENTE", "O cliente escolhe pizzas, revisa o carrinho e confirma o pedido no checkout.", "Esse fluxo reduz erros no atendimento e organiza as informações antes de chegar à cozinha.");
  screenshot(slide, "02-cardapio.png", 0.62, 2.45, 3.85, 3.15);
  screenshot(slide, "03-carrinho.png", 4.74, 2.45, 3.85, 3.15);
  screenshot(slide, "04-checkout.png", 8.86, 2.45, 3.85, 3.15);
  slide.addText("1. Cardápio", { x: 0.62, y: 5.82, w: 3.85, h: 0.25, fontSize: 12, color: C.gold, bold: true, align: "center", margin: 0 });
  slide.addText("2. Carrinho", { x: 4.74, y: 5.82, w: 3.85, h: 0.25, fontSize: 12, color: C.gold, bold: true, align: "center", margin: 0 });
  slide.addText("3. Checkout", { x: 8.86, y: 5.82, w: 3.85, h: 0.25, fontSize: 12, color: C.gold, bold: true, align: "center", margin: 0 });
  addFooter(slide, 6);
}

{
  const slide = pptx.addSlide();
  title(slide, "ACOMPANHAMENTO", "O cliente vê o status do pedido sem precisar chamar a pizzaria.", "As etapas deixam claro se o pedido foi recebido, está em preparo, saiu para entrega ou foi entregue.");
  screenshot(slide, "05-acompanhamento.png", 1.02, 2.45, 11.1, 3.55);
  addFooter(slide, 7);
}

{
  const slide = pptx.addSlide();
  title(slide, "PAINEL DA PIZZARIA", "A equipe gerencia pedidos por status em um painel tipo kanban.", "O painel mostra cliente, telefone, itens, forma de pagamento, total e botões para avançar ou voltar o pedido.");
  screenshot(slide, "06-painel.png", 1.0, 2.42, 11.35, 3.62);
  addFooter(slide, 8);
}

{
  const slide = pptx.addSlide();
  title(slide, "IMPACTO", "A solução ajuda estabelecimentos a vender melhor e trabalhar com menos confusão.", "Mesmo como protótipo, o sistema mostra como tecnologia simples pode melhorar rotina, atendimento e controle.");
  card(slide, 0.85, 2.8, 3.45, 2.25, "Para o cliente", "Compra mais clara, acompanhamento do pedido e menos necessidade de contato manual.", C.gold);
  card(slide, 4.94, 2.8, 3.45, 2.25, "Para a equipe", "Fila organizada, informações completas e status visível para todos.", C.green);
  card(slide, 9.03, 2.8, 3.45, 2.25, "Para o negócio", "Base para relatórios, controle de demanda, integração com pagamento e estoque.", C.red);
  slide.addText("Próximos passos: autenticação real, banco de dados, Pix/cartão, estoque de ingredientes e relatórios de vendas.", { x: 2.6, y: 5.62, w: 8.1, h: 0.55, fontSize: 14.5, color: C.text, bold: true, align: "center", fit: "shrink", margin: 0 });
  addFooter(slide, 9);
}

await pptx.writeFile({ fileName: path.join(outDir, "apresentacao-sistema-pizzaria.pptx") });
