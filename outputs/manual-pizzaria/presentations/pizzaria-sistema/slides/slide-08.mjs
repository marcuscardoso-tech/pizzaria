import { C, base, footer, screenshot } from "./common.mjs";

export async function slide08(presentation, ctx) {
  const slide = presentation.slides.add();
  base(slide, ctx, "PAINEL DA PIZZARIA", "A equipe gerencia pedidos por status em um painel tipo kanban.", "O painel mostra cliente, telefone, itens, forma de pagamento, total e botões para avançar ou voltar o pedido.");
  await screenshot(slide, ctx, "06-painel.png", 96, 245, 1088, 360);
  footer(slide, ctx, 8);
  return slide;
}
