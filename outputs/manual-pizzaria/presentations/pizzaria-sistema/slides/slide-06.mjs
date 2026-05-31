import { C, base, footer, screenshot } from "./common.mjs";

export async function slide06(presentation, ctx) {
  const slide = presentation.slides.add();
  base(slide, ctx, "FLUXO DO CLIENTE", "O cliente escolhe pizzas, revisa o carrinho e confirma o pedido no checkout.", "Esse fluxo reduz erros no atendimento e organiza as informações antes de chegar à cozinha.");
  await screenshot(slide, ctx, "02-cardapio.png", 62, 245, 370, 300);
  await screenshot(slide, ctx, "03-carrinho.png", 455, 245, 370, 300);
  await screenshot(slide, ctx, "04-checkout.png", 848, 245, 370, 300);
  ctx.addText(slide, { x: 62, y: 568, w: 370, h: 30, text: "1. Cardápio", fontSize: 18, color: C.gold, bold: true, align: "center" });
  ctx.addText(slide, { x: 455, y: 568, w: 370, h: 30, text: "2. Carrinho", fontSize: 18, color: C.gold, bold: true, align: "center" });
  ctx.addText(slide, { x: 848, y: 568, w: 370, h: 30, text: "3. Checkout", fontSize: 18, color: C.gold, bold: true, align: "center" });
  footer(slide, ctx, 6);
  return slide;
}
