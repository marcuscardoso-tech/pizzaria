import { C, asset, footer } from "./common.mjs";

export async function slide01(presentation, ctx) {
  const slide = presentation.slides.add();
  ctx.addShape(slide, { x: 0, y: 0, w: ctx.W, h: ctx.H, fill: C.bg });
  await ctx.addImage(slide, {
    path: asset("assets", "pizza-hero.png"),
    x: 540,
    y: 0,
    w: 740,
    h: 720,
    fit: "cover",
    alt: "Pizza artesanal",
  });
  ctx.addShape(slide, { x: 0, y: 0, w: 760, h: 720, fill: "#11100EEE" });
  ctx.addShape(slide, { x: 0, y: 0, w: 16, h: 720, fill: C.gold });
  ctx.addText(slide, { x: 70, y: 82, w: 260, h: 28, text: "PROJETO WEB", fontSize: 15, color: C.gold, bold: true });
  ctx.addText(slide, {
    x: 68,
    y: 128,
    w: 640,
    h: 170,
    text: "Sistema de pedidos para pizzaria",
    fontSize: 58,
    color: C.text,
    bold: true,
    typeface: ctx.fonts.title,
  });
  ctx.addText(slide, {
    x: 72,
    y: 322,
    w: 540,
    h: 92,
    text: "Uma solução para melhorar o atendimento ao cliente, organizar pedidos e acompanhar o fluxo da cozinha até a entrega.",
    fontSize: 22,
    color: C.muted,
  });
  ctx.addShape(slide, { x: 72, y: 460, w: 190, h: 46, fill: C.gold });
  ctx.addText(slide, { x: 88, y: 473, w: 160, h: 22, text: "Pizza na Pedra", fontSize: 18, color: "#1A0F0B", bold: true, align: "center" });
  footer(slide, ctx, 1);
  return slide;
}
