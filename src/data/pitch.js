import { about } from "./about"

/**
 * A proposta para quem chega de uma empresa: o que muda, por que confiar e
 * como eu trabalho. O hero da versão simples e o "Sobre mim" da interativa
 * leem daqui, então a promessa é uma só nas duas.
 */
export const pitch = {
  headlineLead: "Sistemas que escalam,",
  headlineAccent: "com agentes de IA em cada etapa.",
  lead: "Sou dev antes de ser gestor. Desenho a arquitetura, escrevo código, monitoro o que vai pro ar e lidero o time que mantém tudo de pé. Agentes de IA trabalham junto em cada etapa, e cada um tem limite de autonomia e alguém respondendo pelo que ele entrega.",
  primaryCta: "Conversar sobre o seu sistema",
  secondaryCta: "Ver como eu trabalho",
}

/** Números que dá para conferir no próprio site. Nada de dado interno de cliente. */
export const metrics = [
  { value: "+50", label: "processos automatizados no Streamline" },
  { value: `${about.yearsAtCompany} anos`, label: "na Tech for Humans, de dev a gerente" },
  { value: "8", label: "pessoas no time de cloud, segurança e processos" },
  { value: "2", label: "artigos publicados no IEEE IISA" },
]

/** Como uma conversa vira entrega. */
export const method = [
  {
    step: "01",
    title: "Entender o sistema",
    body: "Antes de propor qualquer coisa, eu entro no código, nos logs e no processo. Agente ajuda a ler o legado rápido, mas quase sempre o problema não é o que parecia na primeira reunião.",
  },
  {
    step: "02",
    title: "Desenhar e construir",
    body: "Arquitetura, código e automação saem juntos. Cada agente passa pela Régua de autonomia: seis perguntas dizem até onde ele vai sozinho e onde uma pessoa assina.",
  },
  {
    step: "03",
    title: "Colocar no ar e acompanhar",
    body: "Deploy padronizado, monitoramento e alerta que já chega com contexto pra quem resolve. E uma métrica pra saber se melhorou. Se depende de mim para funcionar, não terminou.",
  },
]
