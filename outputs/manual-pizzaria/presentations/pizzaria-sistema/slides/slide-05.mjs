import { C, base, footer, screenshot } from "./common.mjs";

export async function slide05(presentation, ctx) {
  const slide = presentation.slides.add();
  base(slide, ctx, "TELA INICIAL", "A home apresenta a proposta do sistema e dá acesso rápido ao cardápio e ao painel.", "O visual segue a identidade da pizzaria: fundo escuro, destaque em amarelo/dourado e imagem de pizza.");
  await screenshot(slide, ctx, "01-home.png", 88, 250, 1104, 360);
  footer(slide, ctx, 5);
  return slide;
}
