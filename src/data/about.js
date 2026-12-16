export const START_AT_COMPANY = new Date("2021-09-01T12:00:00")

function yearsSince(date) {
  const now = new Date()
  let years = now.getFullYear() - date.getFullYear()
  const beforeAnniversary =
    now.getMonth() < date.getMonth() ||
    (now.getMonth() === date.getMonth() && now.getDate() < date.getDate())
  if (beforeAnniversary) years -= 1
  return years
}

/** Onde a tese já foi testada: a prova vem antes de qualquer clique. */
export const proof = ["HackTown 2026", "JobShop UNIFEI", "IEEE IISA 2025 e 2026", "NASA Space Apps"]

export const about = {
  yearsAtCompany: yearsSince(START_AT_COMPANY),
  stack: [
    { area: "Código", items: ["React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "APIs e integrações"] },
    { area: "Arquitetura", items: ["Microsserviços", "Filas e eventos", "Integrações", "AWS", "Azure"] },
    { area: "IA", items: ["Agentes", "MCP e skills", "LLMs", "Régua de autonomia"] },
    { area: "Operação", items: ["CI/CD", "Observabilidade", "Alertas", "FinOps"] },
    { area: "Gestão", items: ["Time de 8 pessoas", "Rituais com agentes", "Segurança, LGPD e ISO 27001", "DPO"] },
  ],
}
