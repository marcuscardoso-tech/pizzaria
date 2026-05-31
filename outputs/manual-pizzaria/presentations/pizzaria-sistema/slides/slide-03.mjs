import { C, base, card, footer } from "./common.mjs";

export async function slide03(presentation, ctx) {
  const slide = presentation.slides.add();
  base(slide, ctx, "PROPOSTA", "O sistema centraliza o pedido do cliente e transforma cada etapa em um fluxo simples.", "A solução foi pensada para ser objetiva: o cliente compra com poucos passos e a pizzaria acompanha tudo em um painel.");
  card(slide, ctx, 76, 285, 300, 230, "Cliente", "Cadastro, cardápio, carrinho, pagamento e acompanhamento do pedido.", C.gold);
  card(slide, ctx, 490, 285, 300, 230, "Sistema", "Registra dados, calcula total, salva pedidos e atualiza status.", C.red);
  card(slide, ctx, 904, 285, 300, 230, "Pizzaria", "Visualiza pedidos por etapa: recebido, em preparo, saiu para entrega e entregue.", C.green);
  ctx.addShape(slide, { x: 399, y: 390, w: 68, h: 6, fill: C.gold });
  ctx.addShape(slide, { x: 813, y: 390, w: 68, h: 6, fill: C.gold });
  footer(slide, ctx, 3);
  return slide;
}
