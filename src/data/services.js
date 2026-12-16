import { Activity, Blocks, Code, Users } from "lucide-react"

/**
 * Os problemas que eu resolvo. `problem` é a dor do jeito que a empresa fala,
 * `body` é o que eu faço com ela (e onde o agente de IA entra), `proof` aponta
 * para a prova que já está no site e `subject` é o assunto do email.
 */
export const services = [
  {
    id: "arquitetura",
    icon: Blocks,
    title: "Arquitetura que aguenta crescer",
    problem: "“O sistema cresceu sem desenho e cada mudança quebra outra coisa.”",
    body: "Entro no código, mapeio o que existe e desenho o próximo passo pensando em escala: serviços, filas, dados e integrações. Agentes me ajudam a ler o legado rápido. A decisão de desenho fica comigo.",
    proof: "Streamline · open source · +50 processos em produção",
    subject: "Conversa sobre arquitetura",
  },
  {
    id: "desenvolvimento",
    icon: Code,
    title: "Desenvolvimento com agentes",
    problem: "“O time não dá conta da fila, e quando acelera a qualidade cai.”",
    body: "Escrevo código e monto o jeito do time trabalhar com agentes: revisão de PR, testes, refactor e documentação, com skills e MCP. Segurança, LGPD e ISO 27001 já estão na esteira, então acelerar não vira risco.",
    proof: "Régua de autonomia · HackTown 2026 · Mestrado em IA",
    subject: "Conversa sobre desenvolvimento com IA",
  },
  {
    id: "operacao",
    icon: Activity,
    title: "Monitoramento e operação",
    problem: "“A gente descobre o problema pelo cliente, e a conta da nuvem só sobe.”",
    body: "Fundei a área de DevOps da empresa: CI/CD, observabilidade e deploy padronizado em Azure e AWS. O alerta chega com contexto pra quem resolve, e eu respondo também pelo custo de nuvem (FinOps).",
    proof: "DevOps e FinOps na Tech for Humans",
    subject: "Conversa sobre monitoramento e cloud",
  },
  {
    id: "gestao",
    icon: Users,
    title: "Gestão de times de tecnologia",
    problem: "“Ninguém sabe direito o que está andando, e tudo depende de reunião.”",
    body: "Lidero um time de 8 pessoas em cloud, segurança e processos. Agentes preparam a daily, cobram pendência e fecham a semana. O time gasta o tempo decidindo, não montando relatório.",
    proof: "Time de 8 pessoas · rituais com agentes",
    subject: "Conversa sobre gestão de times",
  },
]
