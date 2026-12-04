# Plano — Redesign visual e motion do portfólio

> Escopo fechado via sessão de grilling em 2026-12-03. Plano único, sem issues separadas.
> Baseline de implementação: commit `bf2f53a` (`HEAD`). Nenhum código de produção foi alterado ainda.

## 1. Decisões fechadas

| # | Decisão | Escolha |
|---|---|---|
| Q1 | Baseline | `HEAD` — descartar o redesign não commitado |
| Q8 | Preservação do trabalho atual | Salvar patch + `git stash` + tag de referência antes de resetar |
| Q2 | Estrutura da página | Seções, ordem, âncoras e conteúdo fixos; composição interna pode mudar |
| Q3 | Escopo visual | Refresh visual + motion, mantendo paleta |
| Q9 | Paleta | A do `HEAD`: marinho `#050B1A`, royal `#2F5BFF`, accent `#6AA8FF`; display Space Grotesk |
| Q4 | Stack de animação | `motion` (sucessor do Framer Motion) + CSS para loops/estados simples |
| Q5/Q12 | Entregável | Um plano único `.scratch/redesign-motion/plan.md`, com valores exatos |
| Q6 | Pronto | Build/typecheck verdes, motion fluido, reduced-motion respeitado, QA 360/768/1440, conteúdo intacto |
| Q7 | Público | Recrutadores **e** clientes freelance |
| Q11 | Intensidade | Expressivo no site inteiro, com propósito — não decorativo |
| Q10 | Extras do HEAD | Remover Particles, tema MAR, typewriter e tilt/glow; manter contadores |
| Q14 | Currículo | Manter o código do `ResumeModal`; CTA oculto enquanto não houver PDF (`resume.file` é `null`) |
| Q13 | Conteúdo | Intocado; placeholders e assets pendentes ficam fora de escopo |
| Q15 | Hero | Entrada em stagger, terminal por último, ~700–900ms |
| Q16 | Scroll | `whileInView` do `motion`, scroll nativo, sem Lenis/parallax |
| Q17 | Marquee | Scroll contínuo restaurado, pausa no hover/focus, desligado em reduced-motion |
| Q18 | Cards | Hover com elevação, borda acesa, zoom sutil de mídia; sem tilt 3D/spotlight |
| Q19 | Timeline/Stats | Linha desenha no scroll, dots em sequência, contadores contam uma vez |
| Q20 | Overlays | `AnimatePresence`, Lightbox via layout compartilhado do card de origem |
| Q21 | Tokens | Escala única de durações/easings/springs |
| Q22 | Ordem | 5 fases: checkpoint → fundação → visual → reveals → momentos/QA |

## 2. Baseline e checkpoint (Fase 0)

O working tree atual (29 arquivos, ~+1,7k/−1,9k linhas) **não** entra no redesign. Antes de qualquer alteração:

1. Salvar o diff completo em `.scratch/redesign-motion/pre-redesign.patch`:
   `git diff > .scratch/redesign-motion/pre-redesign.patch`
2. Guardar o working tree: `git stash push -m "redesign simplificado pré-Emil"`
3. Criar tag de referência no commit atual: `git tag pre-emil-redesign HEAD`
4. Confirmar `git status` limpo e `git stash list` com a entrada.
5. Se algo do descarte for útil depois (ex.: algum ajuste de spacing), recuperar do patch/stash — **nunca** reaplicar em bloco.

Não commitar o stash nem o patch no histórico do site. O patch é seguro local de recuperação.

## 3. Objetivos e não-objetivos

**Objetivos**

- Refazer a camada visual com a paleta azul do `HEAD`, tipografia mais autoral (Space Grotesk no display) e superfícies/ritmo mais refinados.
- Substituir o reveal único e genérico por um sistema de motion coerente, com coreografia por seção.
- Entregar os dois momentos de maior impacto (Hero e Lightbox) com qualidade de produto.
- Remover movimento decorativo herdado (partículas, typewriter, MAR, tilt) sem remover funcionalidade real.
- Manter a página reconhecível: mesmas 10 seções, mesma ordem, mesmas âncoras, mesmo conteúdo.

**Não-objetivos**

- Novas seções, rotas, i18n, backend de formulário ou CMS.
- Tema claro ou alternativo (o do `HEAD` era o MAR, que sai).
- Troca de paleta ou de identidade de marca.
- Correção de conteúdo placeholder (`(exemplo)`, TODOs), foto de perfil ou PDF de currículo.
- Scroll suave de biblioteca, parallax, tilt 3D, spotlight de cursor, animações infinitas decorativas.

## 4. Princípios de motion

Derivados da skill do Emil, aplicáveis a cada decisão abaixo:

1. **Propósito antes de estética** — cada animação responde a uma pergunta: orientar, confirmar, conectar ou hierarquizar. Se não responde, não entra.
2. **Só transform/opacity** — nada de `width`, `height`, `top`, `left`, `margin`. `filter` só em hover curto e nunca em loop.
3. **Continuidade espacial** — overlays nascem do elemento que os abriu (`transform-origin`/layout compartilhado), não do centro da tela.
4. **Interrompível** — springs para o que o usuário pode agarrar (overlays, menu); transições para mudanças de estado.
5. **Uma vez, não para sempre** — reveals disparam uma vez; loops perpétuos só o marquee, e pausável.
6. **Rápido por padrão** — microinterações 120–220ms; só os dois momentos expressivos passam de 320ms.
7. **Respeito absoluto** — `prefers-reduced-motion` remove transform/movimento, mantém opacidade curta ou corte seco.
8. **Silêncio** — nenhum efeito em scroll rápido, foco por teclado ou toque; hover só em `(hover: hover) and (pointer: fine)`.

## 5. Stack e dependências

| Item | Decisão |
|---|---|
| Lib de motion | `motion@^14.14.0` (React 19 suportado; importar de `motion/react`) |
| Scroll suave | Nativo (`html { scroll-behavior: smooth }` + `scroll-padding-top`) |
| Loops CSS | Marquee em keyframe CSS (compositor), não em JS |
| Ícones/fontes | Manter Font Awesome e Google Fonts já usados no `HEAD` |
| Bundle | Baseline atual: 75,8 KB gzip de JS; teto pós-`motion`: **≤ 125 KB gzip** |

Adicionar apenas `motion` em `dependencies`. Nada de `lenis`, `gsap`, `clsx` ou similares.

## 6. Identidade visual (refresh mantendo a paleta)

Valores do `HEAD`, consolidados como fonte única em `src/styles/portfolio.css`:

### Cores

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#050B1A` | Fundo global |
| `--bg-alt` | `#081330` | Seções alternadas |
| `--surface` | `#0C1A3C` | Cards |
| `--surface-2` | `#112350` | Cards em destaque / inputs |
| `--border` | `#1D3468` | Bordas padrão |
| `--border-soft` | `#13264F` | Divisórias |
| `--text` | `#E8F1FF` | Texto principal |
| `--text-muted` | `#A9BEE8` | Texto secundário |
| `--text-faint` | `#7A92C6` | Legendas/metadata |
| `--royal` | `#2F5BFF` | Gradientes/brilho decorativo |
| `--accent` | `#6AA8FF` | CTA, foco, destaque |
| `--accent-dim` | `#4F86F0` | Hover de CTA |
| `--accent-soft` | `rgba(106,168,255,.14)` | Fundos de destaque |
| `--accent-2` | `#8FD3FF` | Tags de tecnologia |
| `--accent-2-soft` | `rgba(143,211,255,.12)` | Fundo de tags |
| `--on-accent` | `#04122E` | Texto sobre accent |
| `--whatsapp` | `#25D366` | FAB |

### Tipografia

- `--font-display: "Space Grotesk"` — 500/600/700, títulos e nome.
- `--font-body: "Inter"` — 400/500/600/700, corpo.
- `--font-mono: "JetBrains Mono"` — 400/500/600, eyebrow, metadata, terminal.

| Nível | Spec |
|---|---|
| Hero H1 | `clamp(2.6rem, 6vw, 4.4rem)`, Space Grotesk 700, `letter-spacing: -0.03em`, `line-height: 1.02` |
| H2 de seção | `clamp(1.8rem, 3.4vw, 2.6rem)`, Space Grotesk 600, `letter-spacing: -0.02em` |
| H3 de card | `1.125–1.35rem`, Space Grotesk 600 |
| Eyebrow | JetBrains Mono 500, `0.72rem`, uppercase, `letter-spacing: .18em`, `--accent` |
| Corpo | `1rem`, `line-height: 1.65`, `--text-muted` |
| Metadata | JetBrains Mono 400, `0.8rem`, `--text-faint` |

### Espaço, forma e superfície

- Escala de espaço: `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128`.
- Padding vertical de seção: `clamp(72px, 10vw, 128px)`.
- Container `1180px`; gutters `clamp(20px, 4vw, 32px)`.
- Raios: `8px` (chips), `14px` (inputs/botões), `20px` (cards), `24px` (overlays/painéis).
- Card: borda `1px solid var(--border)`, fundo `linear-gradient(180deg, var(--surface), color-mix(in srgb, var(--bg) 70%, var(--surface)))`, sombra `0 24px 60px rgba(2,8,24,.45)`.
- Hover de card: borda `var(--accent-border)`, sombra com tom accent, `translateY(-3px)`.
- Foco visível: `outline: 2px solid var(--accent); outline-offset: 3px` — nunca remover sem substituto.
- Divisória de seção: hairline de `--border-soft` com gradiente que apaga nas pontas.

### Composição interna (permitida pela Q2)

- Hero assimétrico: `1.15fr / 0.85fr`, terminal à direita; empilha em ≤ 900px.
- Stats: 3 colunas → 1 em mobile, números em Space Grotesk/tabular.
- Timeline: coluna de thumb `120px` + card `1fr`; linha vertical contínua.
- Experiences/Projects/Certificates: 2 colunas → 1; mídia 16:9 ou 16:10.
- Skills: 3 → 2 → 1 colunas.
- Contact: informação + formulário; formulário mantém `mailto:` (sem backend).

## 7. Sistema de motion

### Tokens (`src/lib/motion.ts` + variáveis CSS)

```ts
export const DURATION = {
  fast: 0.14,        // hover, foco
  base: 0.22,        // reveals, estados
  slow: 0.32,        // cards, mídia
  expressive: 0.42,  // nome do Hero, painel do Lightbox
} as const;

export const EASE = {
  out: [0.23, 1, 0.32, 1],
  inOut: [0.77, 0, 0.175, 1],
  in: [0.4, 0, 1, 1],
} as const;

export const SPRING = {
  gentle: { type: "spring", stiffness: 260, damping: 30, mass: 0.9 },
  snappy: { type: "spring", stiffness: 420, damping: 34, mass: 0.8 },
  soft:   { type: "spring", stiffness: 170, damping: 26, mass: 1 },
} as const;

export const REVEAL = { distance: 20, stagger: 0.05, delay: 0.05 };
```

```css
:root {
  --motion-fast: 140ms;
  --motion-base: 220ms;
  --motion-slow: 320ms;
  --motion-expressive: 420ms;
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
}
```

### Primitivas novas

| Arquivo | Responsabilidade |
|---|---|
| `src/components/motion/Reveal.tsx` | Wrapper `motion.div` com `whileInView`, `viewport={{ once: true, margin: "-10% 0px" }}`, props `y`, `delay`, `as` |
| `src/components/motion/Stagger.tsx` | `Stagger` (container com `staggerChildren`) + `StaggerItem` (filho) |
| `src/lib/motion.ts` | Tokens acima + `prefersReducedMotion()` existente |
| `src/hooks/useCountUp.ts` | Restaurado do `HEAD`, com guard de reduced-motion e IO uma vez |
| `src/hooks/useRevealOnScroll.ts` | **Removido** — substituído por `Reveal`/`Stagger` |

### Regras de implementação

- `viewport={{ once: true }}` em tudo que é reveal; nada re-anima ao rolar para cima.
- Distância padrão de reveal: `20px`; dentro de cards: `12px`.
- Stagger de cards: `50ms`; listas longas (tags) limitadas a `20ms` e no máximo 10 itens animados.
- `initial={false}` quando reduced-motion estiver ativo (via `useReducedMotion`).
- Hover/press em CSS sempre que possível; `motion` só quando há orquestração, layout compartilhado ou exit.
- Nunca animar `box-shadow` em loop; transição curta no hover é aceitável, mas preferir borda/opacidade + transform.
- `will-change: transform` só durante a animação; remover depois (classes utilitárias pontuais).

## 8. Spec por seção

### Topbar + navegação

- Estado `is-scrolled`: fundo/blur e borda em `180ms`.
- Link ativo: indicador deslizante com `layoutId="nav-indicator"` (spring `snappy`); cor do link em `140ms`.
- Menu mobile: `AnimatePresence`; painel `opacity 0→1` + `y -8px→0`, `180ms` `--ease-out`; hambúrguer vira X com spring `snappy`.
- Scroll progress: `useScroll` + `useSpring` (stiffness 180, damping 30); reduced-motion usa valor cru, sem spring.

### Hero (momento expressivo #1)

Sequência única no load, `staggerChildren: 0.07`, `delayChildren: 0.1`:

1. Eyebrow — `y: 12 → 0`, `220ms`.
2. Nome — revelação por máscara `clipPath: inset(0 0 100% 0) → inset(0)`, `420ms`, `--ease-out`.
3. Cargo (texto estático; typewriter removido) — `y: 16 → 0`, `320ms`.
4. Tagline — fade + `y`, `220ms`.
5. Tags — stagger `40ms`.
6. CTAs — stagger `40ms`.
7. Terminal/painel — `x: 24 → 0`, `y: 16 → 0`, spring `gentle`, delay `0.35`.
8. Scroll cue — fade no fim; sem bounce.

Total ≤ 900ms. Reduced-motion: fade global de `120ms`, sem clip/translate.

### Stats

- Cards em `Stagger` (`50ms`).
- Contadores: 0 → valor em `900ms` `--ease-out`, uma vez, `font-variant-numeric: tabular-nums`.
- Reduced-motion: valor final imediato.
- Hover: `translateY(-2px)` + borda accent, `160ms`.

### TechMarquee

- Track duplicado, `translateX(0 → -50%)` linear `28s` infinito.
- Pausa em `:hover` e `:focus-within`; `prefers-reduced-motion`: lista estática com wrap, sem animação.
- Máscara de fade nas bordas; `aria-hidden` no track duplicado.

### About

- Bloco de texto em `Reveal` (`y: 20`, `220ms`).
- Lista "Objetivos": itens em `Stagger` (`40ms`, `y: 12`).
- Primeiro parágrafo com peso maior (lead), sem animação própria.

### Timeline

- Linha: `scaleY: 0 → 1`, origem no topo, `600ms` `--ease-out` ao entrar na viewport.
- Dots: spring `snappy` em sequência (`70ms`).
- Cards: `y: 16 → 0` + fade, `220ms`, após o dot correspondente.
- Reduced-motion: linha/dots/cards estáticos.

### Experiences

- Cards em `Stagger` (`60ms`), `y: 20`.
- Hover: elevação `-3px`, borda accent, sombra, `220ms`.
- Chips sem animação individual.

### Projects

- Cards em `Stagger` (`70ms`).
- Hover: card `-3px`; mídia `scale(1.03)` em `320ms` `--ease-out`; seta/link com deslocamento `2px`.
- Sem tilt, sem glow seguindo cursor.
- Mídia em `overflow: hidden` + `border-radius` para o zoom não vazar.

### Certificates + Lightbox (momento expressivo #2)

- Cards em `Stagger` (`50ms`); hover igual aos Projects; `:active` `scale(0.985)`.
- Card é `button` acessível (ou link com `role`), com `aria-haspopup="dialog"`.
- Lightbox:
  - `AnimatePresence` com presença controlada pelo contexto.
  - Mídia do card e mídia do Lightbox compartilham `layoutId={`cert-${id}`}` → continuidade espacial.
  - Backdrop: `opacity 0 → 1`, `180ms`.
  - Painel: spring `gentle`; conteúdo textual faz crossfade com delay `80ms`.
  - Saída: painel `160ms` `--ease-in`, backdrop `140ms`; sempre mais rápida que a entrada.
  - Preservar: Esc, clique no backdrop, foco inicial no fechar, `body.overflow` lock, retorno de foco ao card.
  - Reduced-motion: fade de `120ms`, sem layout/scale.

### Skills

- Cards em `Stagger` (`60ms`).
- Pills: stagger `20ms` dentro de cada card, limitado aos 10 primeiros.
- Hover do card: `-2px` + borda accent.

### Contact

- Info e formulário em `Stagger` (`60ms`).
- Campos: foco com borda accent + `box-shadow` em `160ms`; manter `:focus-visible` do botão.
- Nota de status (`formNote`): fade + `y: 8 → 0`, `180ms`, com `aria-live="polite"`.
- Botão de envio: press `scale(0.97)` via regra global.

### Footer

- `Reveal` único (`y: 12`, `220ms`). Sem outras animações.

### WhatsApp FAB

- Montagem: `scale 0.8 → 1` + fade, spring `gentle`, delay `0.6`.
- Hover: `scale(1.04)` + brilho leve, `160ms`.
- Press: `scale(0.97)`.
- Sem `ping`/`ripple` infinito.

### ResumeModal (mantido, oculto)

- Código e estilos preservados (`ResumeModal.tsx`, contexto, CSS).
- O CTA que o abre só renderiza se `portfolio.resume.file` for truthy. Hoje é `null` → nada aparece.
- Quando houver PDF, herda o mesmo padrão de overlay do Lightbox.
- Não criar placeholder nem PDF fake.

## 9. Arquitetura e mudanças de código

### Adicionar

- `motion` em `package.json`.
- `src/components/motion/Reveal.tsx`
- `src/components/motion/Stagger.tsx`
- Tokens de motion em `src/lib/motion.ts`
- `useCountUp` restaurado (do `HEAD`) com guards.

### Alterar

- `src/App.tsx` — remover estado/tema MAR, `useGlobalEffects`, `useMarTheme`; manter `useScrollSpy` onde couber; remover `useRevealOnScroll`.
- `src/components/layout/Topbar.tsx` — remover props de tema MAR/toggle; CTA de currículo condicional; indicador de nav.
- `src/components/layout/ScrollProgress.tsx` — `useScroll` + `useSpring`; guard reduced-motion.
- `src/components/layout/Footer.tsx` — reveal.
- `src/components/sections/*` — composição visual + `Reveal`/`Stagger` + hover.
- `src/components/overlays/Lightbox.tsx` + `src/context/OverlaysContext.tsx` — `AnimatePresence`, layout compartilhado, id do certificado ativo.
- `src/components/overlays/WhatsAppFab.tsx` — montagem/hover.
- `src/components/sections/Hero.tsx` — remover `Particles` e `useTypewriter`; coreografia.
- `src/components/sections/TechMarquee.tsx` — track duplicado + pausa.
- `src/styles/portfolio.css` — paleta/tipografia/espaço/superfícies, tokens de motion, remoção de MAR/Particles/typewriter/tilt, keyframe do marquee.

### Remover

- `src/components/Particles.tsx`
- `src/theme/mar-theme.js`
- `src/hooks/useMarTheme.ts`
- `src/hooks/useTypewriter.ts`
- `src/hooks/useGlobalEffects.ts`
- `src/hooks/useRevealOnScroll.ts` (substituído)
- Classes/ids e CSS órfãos do MAR, partículas, terminal animado e tilt.

### Manter

- `src/hooks/useScrollSpy.ts`
- `src/hooks/useInViewOnce.ts` (usado pelo contador, se for o caso)
- `src/hooks/useCountUp.ts` (restaurado)
- `src/components/overlays/ResumeModal.tsx`
- `src/context/OverlaysContext.tsx` (estendido)
- `src/data/*` — intocado.

## 10. Acessibilidade

- `prefers-reduced-motion`: sem transform/clip, sem marquee, contador salta ao final, overlays só fade ≤ 120ms.
- Hover só em `@media (hover: hover) and (pointer: fine)`.
- Foco visível em todos os interativos; nunca `outline: none` sem substituto.
- Lightbox: `role="dialog"`, `aria-modal`, foco preso, Esc, retorno de foco.
- Nav mobile: `aria-expanded`, fecha com Esc, foco no primeiro link.
- Formulário: labels explícitos, `aria-live` na nota de status.
- Conteúdo essencial nunca depende de JS de animação para aparecer (reveals começam visíveis se reduced-motion ou sem suporte).

## 11. Performance

- Anime apenas `transform`/`opacity`; loops em CSS.
- Nada de listener de scroll controlando layout; progress bar com `useScroll` (sem re-render por frame).
- `motion` importado de `motion/react`, sem importar o pacote inteiro.
- Imagens com `loading="lazy"` e dimensões explícitas (evitar CLS).
- Meta: sem long tasks > 50ms durante scroll em mobile mediano; 60fps percebidos.
- Bundle: medir `dist/assets/*.js` gzip e comparar com o baseline de 75,8 KB; teto 125 KB.

## 12. Fases de implementação

### Fase 0 — Checkpoint

- [ ] Salvar patch, stash e tag conforme seção 2.
- [ ] `git status` limpo; `npm ci` se necessário.
- [ ] Confirmar build do `HEAD` verde (`npm run build`).

### Fase 1 — Fundação

- [ ] Instalar `motion@^14.14.0`.
- [ ] Adicionar tokens de motion (`lib/motion.ts` + variáveis CSS).
- [ ] Criar `Reveal` e `Stagger`.
- [ ] Restaurar `useCountUp` com guards.
- [ ] Remover Particles, MAR, typewriter, tilt/glow e `useGlobalEffects`; ajustar `App`/`Topbar`.
- [ ] CTA de currículo condicional.
- [ ] Build/typecheck verdes.

### Fase 2 — Refresh visual estático

- [ ] Tokens de cor/tipografia/espaço/superfície.
- [ ] Topbar, Hero (sem motion ainda), Stats, Marquee estático, About, Timeline, Experiences, Projects, Certificates, Skills, Contact, Footer.
- [ ] Estados de hover/press/foco em CSS.
- [ ] QA visual 360/768/1440 antes de animar.

### Fase 3 — Sistema de reveals

- [ ] `Reveal`/`Stagger` em todas as seções, substituindo `.reveal`.
- [ ] Remover `useRevealOnScroll` e classe `.reveal`.
- [ ] Verificar once-only, delays e reduced-motion.

### Fase 4 — Momentos expressivos

- [ ] Coreografia do Hero.
- [ ] Marquee contínuo + pausa.
- [ ] Linha/dots da Timeline + contadores.
- [ ] Hover de cards (Projects/Certificates/Experiences/Skills).
- [ ] Indicador de nav + menu mobile + scroll progress.
- [ ] Lightbox com layout compartilhado + `AnimatePresence`.
- [ ] FAB.

### Fase 5 — QA e acabamento

- [ ] Matriz 360/768/1440 (Chrome + um mobile real se possível).
- [ ] `prefers-reduced-motion` em todas as seções.
- [ ] Teclado: topbar, menu, cards, lightbox, formulário.
- [ ] `npm run typecheck` + `npm run build`.
- [ ] Bundle gzip ≤ 125 KB.
- [ ] Remover CSS/ids órfãos e imports mortos.
- [ ] Revisão final contra os critérios de aceite.

## 13. Critérios de aceite

- [ ] As 10 seções, a ordem, as âncoras e o conteúdo/dados permanecem iguais.
- [ ] Paleta azul do `HEAD` e Space Grotesk aplicados de forma consistente.
- [ ] Nenhum efeito de partículas, MAR, typewriter ou tilt remanescente.
- [ ] `ResumeModal` intacto, invisível enquanto `resume.file` for `null`.
- [ ] Hero e Lightbox são os dois momentos expressivos; o resto é contido e funcional.
- [ ] Nenhuma transição em propriedade de layout; sem jank perceptível no scroll.
- [ ] Reduced-motion respeitado em 100% dos movimentos.
- [ ] Hover não dispara em toque; foco visível em todo interativo.
- [ ] `typecheck` e `build` verdes; bundle gzip ≤ 125 KB.
- [ ] QA visual aprovado em 360, 768 e 1440px.

## 14. Pendências fora de escopo (registradas)

- Conteúdo com `(exemplo)`/TODO em `src/data/portfolio.ts`.
- `Profile.photo` existe no tipo/dados, mas não é renderizado.
- `resume.file` é `null`; sem PDF, sem CTA de currículo.
- `public/` só tem favicon.
- `meta theme-color`/`color-scheme` claro herdado do `HEAD` deve ser corrigido para o tema escuro durante a Fase 2 (higiene, não conteúdo).

## 15. Riscos e mitigações

| Risco | Mitigação |
|---|---|
| Perder o trabalho do working tree ao resetar | Patch + stash + tag antes de tudo (Fase 0) |
| `motion` estourar o bundle | Import de `motion/react`, tree-shaking, medir gzip na Fase 1 e na 5 |
| Shared layout do Lightbox conflitar com scroll lock/foco | Implementar isolado na Fase 4; testar teclado e Esc |
| Reveals esconderem conteúdo se JS falhar | `initial={false}` em reduced-motion; conteúdo estático no HTML gerado |
| Coreografia do Hero atrasar LCP | Só opacity/transform, sem bloquear render; total ≤ 900ms |
| Regressão visual em mobile | Fase 2 sem motion + QA 360px antes de animar |
| CSS órfão do MAR/tilt | Checklist de remoção na Fase 1 e busca final por classes/ids |
