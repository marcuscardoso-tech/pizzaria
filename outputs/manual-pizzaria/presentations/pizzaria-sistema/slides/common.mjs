import path from "node:path";

export const C = {
  bg: "#11100E",
  panel: "#1B1916",
  panel2: "#24211D",
  text: "#FFF8EC",
  muted: "#CBBFAE",
  red: "#C93325",
  gold: "#F1B63F",
  green: "#4F8F4B",
  line: "#3B332C",
};

export const asset = (...parts) =>
  path.join(process.cwd(), ...parts);

export function base(slide, ctx, kicker, title, subtitle = "") {
  ctx.addShape(slide, { x: 0, y: 0, w: ctx.W, h: ctx.H, fill: C.bg });
  ctx.addShape(slide, { x: 0, y: 0, w: ctx.W, h: 8, fill: C.gold });
  ctx.addText(slide, {
    x: 64,
    y: 38,
    w: 280,
    h: 22,
    text: kicker,
    fontSize: 13,
    color: C.gold,
    bold: true,
  });
  ctx.addText(slide, {
    x: 64,
    y: 68,
    w: 720,
    h: subtitle ? 78 : 96,
    text: title,
    fontSize: 40,
    color: C.text,
    bold: true,
    typeface: ctx.fonts.title,
  });
  if (subtitle) {
    ctx.addText(slide, {
      x: 66,
      y: 148,
      w: 650,
      h: 62,
      text: subtitle,
      fontSize: 20,
      color: C.muted,
    });
  }
}

export function footer(slide, ctx, page) {
  ctx.addText(slide, {
    x: 64,
    y: 686,
    w: 260,
    h: 20,
    text: "Pizza na Pedra | Sistema de Pedidos",
    fontSize: 11,
    color: C.muted,
  });
  ctx.addText(slide, {
    x: 1160,
    y: 686,
    w: 60,
    h: 20,
    text: String(page).padStart(2, "0"),
    fontSize: 11,
    color: C.gold,
    bold: true,
    align: "right",
  });
}

export function card(slide, ctx, x, y, w, h, title, body, accent = C.gold) {
  ctx.addShape(slide, {
    x,
    y,
    w,
    h,
    fill: C.panel,
    line: ctx.line(C.line, 1),
  });
  ctx.addShape(slide, { x, y, w: 5, h, fill: accent });
  ctx.addText(slide, {
    x: x + 24,
    y: y + 22,
    w: w - 48,
    h: 34,
    text: title,
    fontSize: 22,
    color: C.text,
    bold: true,
  });
  ctx.addText(slide, {
    x: x + 24,
    y: y + 68,
    w: w - 48,
    h: h - 88,
    text: body,
    fontSize: 16,
    color: C.muted,
  });
}

export async function screenshot(slide, ctx, file, x, y, w, h) {
  await ctx.addImage(slide, {
    path: asset("assets", "screenshots", file),
    x,
    y,
    w,
    h,
    fit: "cover",
    alt: file,
  });
  ctx.addShape(slide, {
    x,
    y,
    w,
    h,
    fill: "#00000000",
    line: ctx.line("#6A5A48", 1),
  });
}
