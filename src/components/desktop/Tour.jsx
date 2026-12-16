import { useEffect, useLayoutEffect, useState } from "react"
import { ArrowLeft, ArrowRight, X } from "lucide-react"

/**
 * Tour de primeira visita: mostra, um passo por vez, onde fica cada coisa
 * no desktop. Pensado para quem nunca usou um site assim. Cada passo aponta
 * para um elemento marcado com data-tour; se ele não estiver na tela (uma
 * janela fechada, por exemplo), o passo é pulado.
 */
const TOUR_STEPS = [
  {
    target: null,
    title: "Oi! Este site funciona como um computador.",
    body: "Em vez de rolar a página, você abre cada parte numa janela, igual no seu computador. Em 30 segundos eu te mostro onde está cada coisa.",
  },
  {
    target: "dock",
    title: "Tudo começa aqui embaixo",
    body: "Cada ícone abre uma parte do site: quem eu sou, projetos, palestras, artigos e contato. Passe o mouse em cima para ver o nome.",
  },
  {
    target: "desk",
    title: "Os mesmos atalhos ficam na mesa",
    body: "Um clique já abre. Não precisa de clique duplo.",
  },
  {
    target: "window",
    title: "Cada parte abre numa janela",
    body: "As bolinhas coloridas no canto fecham, minimizam e aumentam a janela. Para mudar de lugar, arraste pela barra de cima. Dá para abrir várias ao mesmo tempo.",
  },
  {
    target: "search",
    title: "Procurando algo específico?",
    body: "A lupa busca em todo o site. No teclado, ⌘K no Mac ou Ctrl+K no Windows.",
  },
  {
    target: "simple",
    title: "Prefere um site normal?",
    body: "Aqui você lê tudo numa página só, rolando, sem janelas. O conteúdo é o mesmo.",
  },
  {
    target: "contact",
    title: "Quer conversar?",
    body: "Esse botão abre o contato. Escolha o motivo e o e-mail já sai com o assunto certo.",
  },
]

const PAD = 6
const CARD_W = 340
const MARGIN = 12

function findTarget(name) {
  if (!name) return null
  const el = document.querySelector(`[data-tour="${name}"]`)
  if (!el) return null
  const rect = el.getBoundingClientRect()
  if (!rect.width || !rect.height) return null
  return rect
}

/** Próximo passo com alvo visível, andando na direção pedida. */
function nextVisible(from, dir) {
  let i = from
  while (i >= 0 && i < TOUR_STEPS.length) {
    const step = TOUR_STEPS[i]
    if (!step.target || findTarget(step.target)) return i
    i += dir
  }
  return dir > 0 ? TOUR_STEPS.length : 0
}

/** Cartão ao lado do alvo: acima, abaixo ou ao lado, onde couber. */
function placeCard(rect) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  if (!rect) return { left: (vw - CARD_W) / 2, top: vh / 2 - 120 }
  const left = Math.min(Math.max(rect.left + rect.width / 2 - CARD_W / 2, MARGIN), vw - CARD_W - MARGIN)
  if (rect.top > 260) return { left, bottom: vh - rect.top + PAD + MARGIN }
  if (vh - rect.bottom > 260) return { left, top: rect.bottom + PAD + MARGIN }
  // Alvo alto, como a coluna de ícones: o cartão vai para o lado
  const side = rect.right + PAD + MARGIN + CARD_W < vw ? rect.right + PAD + MARGIN : rect.left - PAD - MARGIN - CARD_W
  return { left: side, top: Math.max(MARGIN, rect.top + rect.height / 2 - 100) }
}

export function Tour({ onClose, onSimple }) {
  const [index, setIndex] = useState(0)
  const [rect, setRect] = useState(null)
  const step = TOUR_STEPS[index]
  const isFirst = index === 0
  const isLast = nextVisible(index + 1, 1) >= TOUR_STEPS.length

  // Mede o alvo do passo e acompanha mudanças de tamanho da tela
  useLayoutEffect(() => {
    const measure = () => setRect(findTarget(step?.target))
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [step])

  function go(dir) {
    const target = nextVisible(index + dir, dir)
    if (target >= TOUR_STEPS.length) onClose()
    else setIndex(target)
  }

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose()
      if (event.key === "ArrowRight") go(1)
      if (event.key === "ArrowLeft") go(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  if (!step) return null
  const card = placeCard(rect)
  const shown = TOUR_STEPS.filter((s) => !s.target || findTarget(s.target))
  const position = shown.indexOf(step) + 1

  return (
    <div className="fixed inset-0 z-[2100]" role="dialog" aria-modal="true" aria-labelledby="tour-title">
      {/* Escurece tudo e deixa um "buraco" em volta do alvo */}
      {rect ? (
        <div
          aria-hidden
          className="tour-spot pointer-events-none absolute rounded-xl ring-2 ring-accent"
          style={{
            left: rect.left - PAD,
            top: rect.top - PAD,
            width: rect.width + PAD * 2,
            height: rect.height + PAD * 2,
            boxShadow: "0 0 0 9999px rgba(8, 8, 10, 0.55)",
          }}
        />
      ) : (
        <div aria-hidden className="absolute inset-0 bg-[rgba(8,8,10,0.55)]" />
      )}

      <div
        key={index}
        className="desk-pop absolute rounded-xl border border-line bg-surface p-5 text-ink shadow-[var(--shadow-card)]"
        style={{ width: CARD_W, ...card }}
      >
        <div className="flex items-start justify-between gap-3">
          <p className="label text-accent">
            {position} de {shown.length}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar o tour"
            className="-mr-1 -mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-md text-muted transition-colors hover:bg-line-soft hover:text-ink"
          >
            <X size={15} />
          </button>
        </div>
        <h2 id="tour-title" className="mt-2 text-[15px] font-medium leading-snug">
          {step.title}
        </h2>
        <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">{step.body}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {isFirst ? (
            <>
              <button
                type="button"
                onClick={() => go(1)}
                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
              >
                Me mostra <ArrowRight size={14} />
              </button>
              <button
                type="button"
                onClick={onSimple}
                className="rounded-full px-3 py-1.5 text-sm text-ink-soft transition-colors hover:bg-line-soft hover:text-ink"
              >
                Prefiro a versão simples
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Passo anterior"
                className="grid h-8 w-8 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:text-ink"
              >
                <ArrowLeft size={14} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
              >
                {isLast ? "Entendi" : "Próximo"}
                {!isLast && <ArrowRight size={14} />}
              </button>
            </>
          )}
          {!isLast && (
            <button
              type="button"
              onClick={onClose}
              className="ml-auto text-xs text-muted transition-colors hover:text-ink"
            >
              Pular
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
