import { C, base, card, footer } from "./common.mjs";

export async function slide04(presentation, ctx) {
  const slide = presentation.slides.add();
  base(slide, ctx, "COMO FOI FEITO", "O protótipo foi desenvolvido como aplicação web full stack simples e demonstrável.", "A primeira versão usa tecnologias leves para facilitar apresentação, entendimento do código e evolução futura.");
  card(slide, ctx, 64, 275, 265, 230, "Frontend", "HTML, CSS e JavaScript para telas, carrinho, filtros, checkout e atualização visual.", C.gold);
  card(slide, ctx, 360, 275, 265, 230, "Backend", "Servidor Node.js puro com API REST para cardápio, clientes e pedidos.", C.red);
  card(slide, ctx, 656, 275, 265, 230, "Dados", "Arquivo JSON e localStorage para simular persistência sem banco complexo.", C.green);
  card(slide, ctx, 952, 275, 265, 230, "Demonstração", "Modo demo por URL e prints reais das telas para apresentação do fluxo.", C.gold);
  footer(slide, ctx, 4);
  return slide;
}
