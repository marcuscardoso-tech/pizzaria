import { C, base, card, footer } from "./common.mjs";

export async function slide02(presentation, ctx) {
  const slide = presentation.slides.add();
  base(slide, ctx, "CONTEXTO", "O atendimento manual dificulta a organização nos horários de maior movimento.", "Em pizzarias pequenas, pedidos chegam por balcão, telefone e mensagens. Sem um sistema centralizado, aumentam atrasos, erros e retrabalho.");
  card(slide, ctx, 64, 270, 350, 210, "Pedidos espalhados", "Anotações em papel ou mensagens separadas dificultam acompanhar quem pediu, o que pediu e em qual etapa está.", C.red);
  card(slide, ctx, 465, 270, 350, 210, "Cozinha sem fila clara", "A equipe pode perder prioridade dos pedidos, observações do cliente e tempo estimado de preparo.", C.gold);
  card(slide, ctx, 866, 270, 350, 210, "Cliente sem retorno", "Sem acompanhamento, o cliente precisa perguntar sobre o andamento e a pizzaria perde agilidade no atendimento.", C.green);
  footer(slide, ctx, 2);
  return slide;
}
