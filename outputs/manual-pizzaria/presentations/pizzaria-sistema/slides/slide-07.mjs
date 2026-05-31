import { C, base, footer, screenshot } from "./common.mjs";

export async function slide07(presentation, ctx) {
  const slide = presentation.slides.add();
  base(slide, ctx, "ACOMPANHAMENTO", "O cliente vê o status do pedido sem precisar chamar a pizzaria.", "As etapas deixam claro se o pedido foi recebido, está em preparo, saiu para entrega ou foi entregue.");
  await screenshot(slide, ctx, "05-acompanhamento.png", 105, 250, 1070, 330);
  footer(slide, ctx, 7);
  return slide;
}
