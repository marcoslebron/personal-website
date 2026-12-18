<script setup lang="ts">
import { scenarios, matchScenario, type AgentStep, type Scenario, type ToolId } from '~/data/agent-scenarios'

const { t, locale } = useI18n()
const inputId = useId()

type Phase = 'idle' | 'thinking' | 'tool' | 'answering' | 'done'

const list = computed(() => scenarios[locale.value === 'en' ? 'en' : 'es'])
const task = ref('')
const phase = ref<Phase>('idle')
const shown = ref<AgentStep[]>([])
const activeTool = ref<ToolId | null>(null)
const usedTools = ref<Set<ToolId>>(new Set())
const answer = ref('')
const elapsed = ref(0)
const runTitle = ref('')

const tools: { id: ToolId, icon: string }[] = [
  { id: 'search', icon: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3' },
  { id: 'data', icon: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3' },
  { id: 'code', icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5' },
  { id: 'tests', icon: 'M9 12l2 2 4-4M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z' },
  { id: 'message', icon: 'M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z' },
  { id: 'diagram', icon: 'M4 4h6v6H4zM14 14h6v6h-6zM10 7h4a3 3 0 0 1 3 3v4' },
]

let runId = 0
let clock: ReturnType<typeof setInterval> | undefined
const reduced = () => import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const wait = (ms: number, id: number) => new Promise<boolean>(resolve =>
  setTimeout(() => resolve(id === runId), reduced() ? Math.min(ms, 150) : ms))

function reset() {
  runId++
  clearInterval(clock)
  phase.value = 'idle'
  shown.value = []
  activeTool.value = null
  usedTools.value = new Set()
  answer.value = ''
  elapsed.value = 0
  runTitle.value = ''
}

async function run(scenario?: Scenario) {
  const typed = task.value.trim()
  const pick = scenario ?? matchScenario(typed, list.value)
  reset()
  const id = runId
  runTitle.value = scenario ? pick.task : (typed || pick.task)
  const started = Date.now()
  clock = setInterval(() => { elapsed.value = (Date.now() - started) / 1000 }, 100)

  for (const step of pick.steps) {
    if (step.kind === 'think') {
      phase.value = 'thinking'
      if (!await wait(900, id)) return
      shown.value.push(step)
      if (!await wait(700, id)) return
    }
    else if (step.kind === 'tool') {
      phase.value = 'tool'
      activeTool.value = step.tool
      shown.value.push({ ...step, result: '' })
      if (!await wait(1100, id)) return
      shown.value[shown.value.length - 1] = step
      usedTools.value = new Set([...usedTools.value, step.tool])
      activeTool.value = null
      if (!await wait(450, id)) return
    }
    else {
      phase.value = 'answering'
      if (!await wait(500, id)) return
      if (reduced()) {
        answer.value = step.text
      }
      else {
        for (const word of step.text.split(' ')) {
          answer.value += (answer.value ? ' ' : '') + word
          if (!await wait(45, id)) return
        }
      }
    }
  }
  phase.value = 'done'
  clearInterval(clock)
}

function choose(s: Scenario) {
  task.value = s.task
  run(s)
}

watch(locale, reset)
onBeforeUnmount(reset)

// Keep the newest step in view inside the log (without scrolling the page).
const log = ref<HTMLElement>()
watch([() => shown.value.length, answer], async () => {
  await nextTick()
  if (log.value) log.value.scrollTop = log.value.scrollHeight
})

const busy = computed(() => phase.value !== 'idle' && phase.value !== 'done')
const toolCalls = computed(() => shown.value.filter(s => s.kind === 'tool').length)
const status = computed(() => t(`agent.status.${phase.value}`))
</script>

<template>
  <section class="agent" aria-labelledby="agent-title">
    <div class="intro">
      <span class="eyebrow">{{ t('agent.eyebrow') }}</span>
      <h2 id="agent-title">{{ t('agent.title') }}</h2>
      <p>{{ t('agent.lead') }}</p>
    </div>

    <div class="board">
      <div class="stage">
        <div class="bot" :class="phase" aria-hidden="true">
          <span class="ring r1" /><span class="ring r2" />
          <div class="face">
            <span class="eye" /><span class="eye" />
            <span class="mouth" />
          </div>
        </div>
        <p class="status" role="status">{{ status }}</p>

        <ul class="belt" :aria-label="t('agent.tools')">
          <li
            v-for="tool in tools"
            :key="tool.id"
            :class="{ active: activeTool === tool.id, used: usedTools.has(tool.id) }"
            :title="t(`agent.tool.${tool.id}`)"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path :d="tool.icon" /></svg>
            <span class="sr-only">{{ t(`agent.tool.${tool.id}`) }}</span>
          </li>
        </ul>

        <dl class="meter">
          <div><dt>{{ t('agent.steps') }}</dt><dd>{{ shown.length }}</dd></div>
          <div><dt>{{ t('agent.calls') }}</dt><dd>{{ toolCalls }}</dd></div>
          <div><dt>{{ t('agent.time') }}</dt><dd>{{ elapsed.toFixed(1) }}s</dd></div>
        </dl>
      </div>

      <div class="console">
        <form class="ask" @submit.prevent="run()">
          <label :for="inputId" class="sr-only">{{ t('agent.inputLabel') }}</label>
          <input
            :id="inputId"
            v-model="task"
            type="text"
            maxlength="140"
            autocomplete="off"
            :placeholder="t('agent.placeholder')"
            :disabled="busy"
          >
          <button v-if="!busy" type="submit" class="btn btn-primary">{{ t('agent.run') }}</button>
          <button v-else type="button" class="btn btn-ghost" @click="reset">{{ t('agent.stop') }}</button>
        </form>
        <div class="presets">
          <span>{{ t('agent.try') }}</span>
          <button v-for="s in list" :key="s.id" type="button" class="tag" :disabled="busy" @click="choose(s)">{{ s.label }}</button>
        </div>

        <ol ref="log" class="log" aria-live="polite">
          <li v-if="!runTitle" class="empty">{{ t('agent.empty') }}</li>
          <li v-else class="task"><span class="kind">{{ t('agent.kind.task') }}</span><span>{{ runTitle }}</span></li>
          <li v-for="(step, i) in shown" :key="i" :class="step.kind">
            <template v-if="step.kind === 'think'">
              <span class="kind">{{ t('agent.kind.think') }}</span><span>{{ step.text }}</span>
            </template>
            <template v-else-if="step.kind === 'tool'">
              <span class="kind">{{ t('agent.kind.tool') }}</span>
              <span>
                <code>{{ step.call }}</code>
                <span v-if="step.result" class="result">→ {{ step.result }}</span>
                <span v-else class="dots" aria-hidden="true"><i /><i /><i /></span>
              </span>
            </template>
          </li>
          <li v-if="answer" class="answer">
            <span class="kind">{{ t('agent.kind.answer') }}</span><span>{{ answer }}<span v-if="phase === 'answering'" class="caret" aria-hidden="true" /></span>
          </li>
        </ol>
        <p class="note">{{ t('agent.note') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.agent { display: flex; flex-direction: column; gap: 32px; }
.intro { display: flex; flex-direction: column; gap: 12px; max-width: 720px; }
.intro h2 { font-size: clamp(40px, 5vw, 56px); }
.intro p { margin: 0; font-size: 18px; color: var(--text-soft); }

.board {
  display: flex; flex-wrap: wrap; gap: 0;
  background: var(--bg-elevated); border: 1px solid var(--line); border-radius: 28px; overflow: hidden;
}
.stage {
  flex: 1 1 300px; min-width: 0; padding: 36px 28px;
  display: flex; flex-direction: column; align-items: center; gap: 20px;
  background: radial-gradient(circle at 50% 30%, var(--wine-tint), transparent 70%);
  border-right: 1px solid var(--line);
}
.console { flex: 999 1 460px; min-width: 0; padding: 28px; display: flex; flex-direction: column; gap: 16px; }

/* The agent */
.bot { position: relative; width: 132px; height: 132px; display: grid; place-items: center; }
.face {
  position: relative; width: 96px; height: 96px; border-radius: 50%;
  background: var(--wine); box-shadow: 0 0 0 6px var(--wine-tint), 0 18px 40px -12px rgba(122, 22, 38, .6);
  display: flex; align-items: center; justify-content: center; gap: 16px;
  animation: breathe 3.2s ease-in-out infinite;
  transition: background-color .3s;
}
.eye { width: 11px; height: 16px; border-radius: 6px; background: #fff; animation: blink 4s infinite; transition: transform .3s; }
.mouth { position: absolute; bottom: 24px; left: 50%; width: 18px; height: 3px; margin-left: -9px; border-radius: 3px; background: #fff; opacity: .7; transition: all .3s; }
.ring { position: absolute; inset: 0; border-radius: 50%; border: 2px solid transparent; opacity: 0; transition: opacity .3s; }
.r1 { border-top-color: var(--accent); }
.r2 { inset: 10px; border-bottom-color: var(--accent); }

.thinking .ring, .tool .ring { opacity: 1; animation: spin 1.1s linear infinite; }
.thinking .r2, .tool .r2 { animation-direction: reverse; animation-duration: 1.6s; }
.thinking .eye { transform: translate(4px, -5px); }
.tool .face { background: var(--accent); }
.tool .eye { height: 4px; transform: translateY(2px); }
.answering .mouth { width: 22px; height: 10px; margin-left: -11px; border-radius: 0 0 12px 12px; opacity: 1; animation: talk .25s ease-in-out infinite alternate; }
.done .mouth { width: 28px; height: 12px; margin-left: -14px; border-radius: 0 0 16px 16px; opacity: 1; }
.done .face { animation: hop .6s var(--ease-out); }

@keyframes breathe { 50% { transform: scale(1.04); } }
@keyframes blink { 0%, 92%, 100% { scale: 1 1; } 95% { scale: 1 .1; } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes talk { to { height: 4px; } }
@keyframes hop { 40% { transform: translateY(-10px); } }

.status { margin: 0; font-family: var(--font-mono); font-size: 13px; color: var(--text-muted); min-height: 1.5em; text-align: center; }

.belt { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 44px); gap: 10px; }
.belt li {
  width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center;
  border: 1px solid var(--line); color: var(--text-faint); background: var(--bg);
  transition: all .25s var(--ease-out);
}
.belt li.used { color: var(--accent); border-color: var(--wine); }
.belt li.active { color: #fff; background: var(--accent); border-color: var(--accent); transform: translateY(-4px) scale(1.08); box-shadow: 0 10px 24px -10px var(--accent); }

.meter { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; width: 100%; margin: 0; padding-top: 16px; border-top: 1px solid var(--line); text-align: center; }
.meter dt { font-family: var(--font-mono); font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--text-muted); }
.meter dd { margin: 4px 0 0; font-family: var(--font-display); font-size: 30px; color: var(--text); font-variant-numeric: tabular-nums; }

/* Console */
.ask { display: flex; flex-wrap: wrap; gap: 10px; }
.ask input {
  flex: 1 1 240px; min-width: 0; min-height: 48px; padding: 0 18px;
  font: inherit; font-size: 16px; color: var(--text);
  background: var(--bg); border: 1px solid var(--line); border-radius: 999px;
}
.ask input:focus { border-color: var(--accent); outline: none; }
.presets { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 14px; color: var(--text-muted); }
.presets .tag { border: 0; cursor: pointer; font-size: 12px; min-height: 32px; }
.presets .tag:disabled { opacity: .5; cursor: default; }

.log {
  list-style: none; margin: 0; padding: 18px; min-height: 300px; max-height: 420px; overflow-y: auto;
  display: flex; flex-direction: column; gap: 12px;
  background: var(--bg); border: 1px solid var(--line); border-radius: 16px;
  font-size: 15px; line-height: 1.55;
}
.log li { display: grid; grid-template-columns: 100px minmax(0, 1fr); gap: 4px 8px; animation: rise .4s var(--ease-out) both; }
.log .empty { display: block; color: var(--text-faint); margin: auto; text-align: center; max-width: 320px; }
.kind { padding-top: 3px; font-family: var(--font-mono); font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--text-muted); }
.task { color: var(--text); font-weight: 500; }
.think { color: var(--text-soft); font-style: italic; }
.tool code { overflow-wrap: anywhere; font-family: var(--font-mono); font-size: 13px; color: var(--accent); background: var(--wine-tint); padding: 2px 8px; border-radius: 6px; }
.result { display: block; margin-top: 4px; overflow-wrap: anywhere; font-family: var(--font-mono); font-size: 13px; color: var(--text-muted); }
.answer { padding: 14px 16px; border-radius: 12px; background: var(--wine); color: #fff; }
.answer .kind { color: var(--wine-ink-soft); }
.caret { display: inline-block; width: 8px; height: 1em; margin-left: 3px; vertical-align: -2px; background: currentColor; animation: blink 1s steps(1) infinite; }
.dots { display: inline-flex; gap: 4px; margin-left: 8px; }
.dots i { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); animation: pulse 1s ease-in-out infinite; }
.dots i:nth-child(2) { animation-delay: .15s; }
.dots i:nth-child(3) { animation-delay: .3s; }
@keyframes pulse { 50% { opacity: .2; } }
.note { margin: 0; font-size: 13px; color: var(--text-faint); }

@media (max-width: 760px) {
  .stage { border-right: 0; border-bottom: 1px solid var(--line); }
  .log li { grid-template-columns: minmax(0, 1fr); }
}
</style>
