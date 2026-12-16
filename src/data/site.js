export const site = {
  name: "Luis Ricardo Santos",
  tagline: "Arquitetura · Desenvolvimento · IA",
  title: "Luis Ricardo Santos | Sistemas que escalam, com agentes de IA",
  description:
    "Luis Ricardo Santos desenvolve sistemas, desenha arquiteturas que escalam e lidera times de tecnologia, com agentes de IA em cada etapa e alguém respondendo por cada um.",
  role: "Gerente de Governança de TI e IA",
  company: "Tech for Humans",
  email: "eu@luisr.com.br",
  github: "https://github.com/luisricar-do",
  repo: "https://github.com/luisricar-do/me",
  linkedin: "https://linkedin.com/in/luisricar-do",
  substack: "https://obigrick.substack.com",
  url: "https://luisr.com.br",
}

/** Link de email com assunto pronto: quem escreve já chega triado. */
export function mailto(subject) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`
}

/** Assunto do botão principal: a conversa que eu mais quero ter. */
export const primarySubject = "Conversa sobre arquitetura e IA"

/** Os motivos pelos quais alguém me escreve. */
export const contactIntents = [
  {
    id: "arquitetura",
    label: "Arquitetura e IA",
    hint: "Sistemas, escala e onde os agentes entram",
    subject: primarySubject,
  },
  {
    id: "palestra",
    label: "Palestra ou mentoria",
    hint: "Eventos, workshops, hackathons, bancas",
    subject: "Convite para palestra ou mentoria",
  },
  {
    id: "oportunidade",
    label: "Oportunidade",
    hint: "Liderança técnica, parcerias e projetos",
    subject: "Oportunidade",
  },
  {
    id: "outro",
    label: "Outro assunto",
    hint: "Ou só uma dúvida",
    subject: "Contato pelo site",
  },
]
