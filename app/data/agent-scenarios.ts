// Scripted runs for the home page agent demo. Nothing here calls a real model:
// the agent "thinks" and "uses tools" by replaying these steps with timing.

export type ToolId = 'search' | 'code' | 'data' | 'message' | 'tests' | 'diagram'

export type AgentStep =
  | { kind: 'think', text: string }
  | { kind: 'tool', tool: ToolId, call: string, result: string }
  | { kind: 'answer', text: string }

export interface Scenario {
  id: string
  label: string
  task: string
  keywords: string[]
  steps: AgentStep[]
}

const es: Scenario[] = [
  {
    id: 'cart',
    label: 'Recuperar un carrito',
    task: 'Un cliente dejó 2 productos en el carrito hace 3 horas. Recupéralo.',
    keywords: ['carrito', 'cart', 'shopify', 'whatsapp', 'venta', 'cliente', 'tienda'],
    steps: [
      { kind: 'think', text: 'Primero necesito saber qué dejó en el carrito y si ya le escribimos antes.' },
      { kind: 'tool', tool: 'data', call: 'shopify.getCart("c_4821")', result: '2 productos · RD$ 4,350 · abandonado hace 3 h' },
      { kind: 'tool', tool: 'search', call: 'crm.history("+1 809 •••")', result: 'Sin mensajes previos · compra anterior en agosto' },
      { kind: 'think', text: 'Es un cliente que ya compró. Un recordatorio amable y un cupón pequeño deberían bastar.' },
      { kind: 'tool', tool: 'message', call: 'whatsapp.draft(tono: "cercano")', result: 'Borrador listo · 212 caracteres' },
      { kind: 'answer', text: '¡Hola, Ana! Vimos que dejaste tus tenis y la gorra en el carrito. Te guardamos todo por 24 h y te dejamos un 10 % con el código VUELVE10. ¿Te ayudo con la talla?' },
    ],
  },
  {
    id: 'review',
    label: 'Revisar un PR',
    task: 'Revisa este pull request y dime si se puede mergear.',
    keywords: ['pr', 'pull', 'bug', 'código', 'codigo', 'code', 'review', 'revisa', 'test', 'merge'],
    steps: [
      { kind: 'think', text: 'Voy a leer el diff antes de opinar, y luego correr los tests.' },
      { kind: 'tool', tool: 'code', call: 'git.diff("main...feature/checkout")', result: '6 archivos · +184 −37' },
      { kind: 'think', text: 'En checkout.ts falta filtrar por tenant en la consulta de cupones. Eso podría mezclar datos entre tiendas.' },
      { kind: 'tool', tool: 'tests', call: 'tests.run("checkout")', result: '41 pasan · 1 falla: coupons are scoped to tenant' },
      { kind: 'tool', tool: 'code', call: 'git.suggest("checkout.ts:88")', result: 'Sugerencia: .where("tenantId", "=", ctx.tenantId)' },
      { kind: 'answer', text: 'Todavía no se puede mergear. Hay un bug real: los cupones no se filtran por tenant (checkout.ts, línea 88) y el test lo confirma. Con la línea sugerida queda listo; el resto del cambio se ve bien.' },
    ],
  },
  {
    id: 'architecture',
    label: 'Diseñar una arquitectura',
    task: 'Propón la arquitectura para un SaaS multi-tenant de clínicas.',
    keywords: [],
    steps: [
      { kind: 'think', text: 'Lo crítico en salud es aislar los datos de cada clínica. Empiezo por ahí.' },
      { kind: 'tool', tool: 'search', call: 'docs.search("aislamiento de tenants")', result: '3 patrones: base por tenant, esquema por tenant, columna tenant_id' },
      { kind: 'think', text: 'Para empezar, columna tenant_id con seguridad a nivel de fila: barato y seguro si se aplica en todas partes.' },
      { kind: 'tool', tool: 'diagram', call: 'diagram.draw("api → servicios → postgres")', result: 'Diagrama de 5 cajas generado' },
      { kind: 'tool', tool: 'tests', call: 'checklist.verify("HIPAA básico")', result: 'Cifrado ✓ · auditoría ✓ · secretos en vault ✓' },
      { kind: 'answer', text: 'Propuesta: una API que resuelve el tenant al inicio de cada petición, servicios que nunca reciben datos sin tenant, y Postgres con seguridad a nivel de fila. Auditoría de cada acceso y secretos en un vault. Si una clínica crece mucho, se mueve a su propia base sin cambiar el código.' },
    ],
  },
]

const en: Scenario[] = [
  {
    id: 'cart',
    label: 'Recover a cart',
    task: 'A customer left 2 items in their cart 3 hours ago. Win them back.',
    keywords: ['cart', 'shopify', 'whatsapp', 'sale', 'customer', 'store', 'shop'],
    steps: [
      { kind: 'think', text: 'First I need to know what they left behind and whether we already reached out.' },
      { kind: 'tool', tool: 'data', call: 'shopify.getCart("c_4821")', result: '2 items · $79 · abandoned 3 h ago' },
      { kind: 'tool', tool: 'search', call: 'crm.history("+1 809 •••")', result: 'No previous messages · last order in August' },
      { kind: 'think', text: 'A returning customer. A friendly nudge and a small coupon should do it.' },
      { kind: 'tool', tool: 'message', call: 'whatsapp.draft(tone: "warm")', result: 'Draft ready · 198 characters' },
      { kind: 'answer', text: 'Hi Ana! You left your sneakers and the cap in your cart. We’re holding them for 24 hours, and here’s 10% off with code COMEBACK10. Want help picking a size?' },
    ],
  },
  {
    id: 'review',
    label: 'Review a PR',
    task: 'Review this pull request and tell me if it can be merged.',
    keywords: ['pr', 'pull', 'bug', 'code', 'review', 'test', 'merge'],
    steps: [
      { kind: 'think', text: 'I’ll read the diff before forming an opinion, then run the tests.' },
      { kind: 'tool', tool: 'code', call: 'git.diff("main...feature/checkout")', result: '6 files · +184 −37' },
      { kind: 'think', text: 'checkout.ts doesn’t filter coupons by tenant. That could leak data between stores.' },
      { kind: 'tool', tool: 'tests', call: 'tests.run("checkout")', result: '41 pass · 1 fails: coupons are scoped to tenant' },
      { kind: 'tool', tool: 'code', call: 'git.suggest("checkout.ts:88")', result: 'Suggestion: .where("tenantId", "=", ctx.tenantId)' },
      { kind: 'answer', text: 'Not yet. There’s a real bug: coupons aren’t filtered by tenant (checkout.ts, line 88), and the failing test confirms it. With the suggested line it’s ready; the rest of the change looks good.' },
    ],
  },
  {
    id: 'architecture',
    label: 'Design an architecture',
    task: 'Propose the architecture for a multi-tenant SaaS for clinics.',
    keywords: [],
    steps: [
      { kind: 'think', text: 'In healthcare the critical part is isolating each clinic’s data. I’ll start there.' },
      { kind: 'tool', tool: 'search', call: 'docs.search("tenant isolation")', result: '3 patterns: database, schema, or tenant_id column per tenant' },
      { kind: 'think', text: 'To start, a tenant_id column with row-level security: cheap, and safe if applied everywhere.' },
      { kind: 'tool', tool: 'diagram', call: 'diagram.draw("api → services → postgres")', result: '5-box diagram generated' },
      { kind: 'tool', tool: 'tests', call: 'checklist.verify("HIPAA basics")', result: 'Encryption ✓ · audit log ✓ · secrets in vault ✓' },
      { kind: 'answer', text: 'Proposal: an API that resolves the tenant at the start of every request, services that never receive data without a tenant, and Postgres with row-level security. Every access is audited and secrets live in a vault. If one clinic grows large, it moves to its own database without code changes.' },
    ],
  },
]

export const scenarios: Record<'es' | 'en', Scenario[]> = { es, en }

/** Picks the script that best fits a free-text task; the last one is the fallback. */
export function matchScenario(task: string, list: Scenario[]): Scenario {
  const text = task.toLowerCase()
  const words = new Set(text.split(/[^\p{L}\p{N}]+/u))
  // Short keywords ("pr") must be whole words; longer ones may be part of a word ("carritos").
  const hits = (k: string) => (k.length <= 3 ? words.has(k) : text.includes(k))
  return list.find(s => s.keywords.some(hits)) ?? list[list.length - 1]!
}
