import { C, base, card, footer } from "./common.mjs";

export async function slide09(presentation, ctx) {
  const slide = presentation.slides.add();
  base(slide, ctx, "IMPACTO", "A solução ajuda estabelecimentos a vender melhor e trabalhar com menos confusão.", "Mesmo como protótipo, o sistema mostra como tecnologia simples pode melhorar rotina, atendimento e controle.");
  card(slide, ctx, 80, 270, 335, 225, "Para o cliente", "Compra mais clara, acompanhamento do pedido e menos necessidade de contato manual.", C.gold);
  card(slide, ctx, 473, 270, 335, 225, "Para a equipe", "Fila organizada, informações completas e status visível para todos.", C.green);
  card(slide, ctx, 866, 270, 335, 225, "Para o negócio", "Base para relatórios, controle de demanda, integração com pagamento e estoque.", C.red);
  ctx.addText(slide, {
    x: 250,
    y: 555,
    w: 780,
    h: 54,
    text: "Próximos passos: autenticação real, banco de dados, Pix/cartão, estoque de ingredientes e relatórios de vendas.",
    fontSize: 20,
    color: C.text,
    bold: true,
    align: "center",
  });
  footer(slide, ctx, 9);
  return slide;
}
