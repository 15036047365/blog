<template>
  <section class="daily" aria-labelledby="daily-title">
    <div class="rail" aria-hidden="true">
      <span class="mono">NO.{{ String(question.id).padStart(3, '0') }}</span>
    </div>

    <div class="main">
      <header class="meta">
        <span class="mono">{{ todayLabel }}</span>
        <span class="tag">{{ question.topic }}</span>
        <span class="mono streak">{{ store.streak > 0 ? `连续 ${store.streak} 天` : '每日一题' }}</span>
      </header>

      <h2 id="daily-title" class="daily-q">{{ question.q }}</h2>

      <ol class="options">
        <li v-for="(option, index) in question.options" :key="index">
          <button
            type="button"
            class="option"
            :class="optionClass(index)"
            :disabled="answered"
            @click="choose(index)"
          >
            <span class="opt-key mono">{{ KEYS[index] }}</span>
            <span class="opt-text">{{ option }}</span>
            <span v-if="answered && index === question.answer" class="mark mono">正确答案</span>
            <span
              v-else-if="answered && index === picked"
              class="mark wrong mono"
            >你的选择</span>
          </button>
        </li>
      </ol>

      <div v-if="answered" class="verdict" aria-live="polite">
        <p class="verdict-line" :class="correct ? 'ok' : 'bad'">
          {{ correct ? '归档正确。' : '归档有误。' }}
        </p>
        <p class="explain">{{ question.explain }}</p>
        <router-link
          v-if="question.link"
          :to="question.link.to"
          class="related mono"
        >相关档案 / {{ question.link.label }} →</router-link>
      </div>

      <footer class="foot">
        <div class="history" role="img" :aria-label="historyLabel">
          <span
            v-for="day in history"
            :key="day.key"
            class="hist"
            :class="[day.state, { today: day.today }]"
            :title="`${day.key} · ${day.label}`"
          ></span>
        </div>

        <button v-if="answered" type="button" class="btn share" @click="share">
          {{ copied ? '已复制' : '复制战绩' }}
        </button>
      </footer>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, reactive, ref } from 'vue'
import { questions } from '@/data/dailyQuestions'

const KEYS = ['A', 'B', 'C', 'D']
const STORAGE_KEY = 'blog.daily.v1'

function dateKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function addDays(date, n) {
  const next = new Date(date)
  next.setDate(next.getDate() + n)
  return next
}

// FNV-1a：把日期散列成稳定的题号，保证同一天所有人拿到同一题。
function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

const todayKey = dateKey()
const yesterdayKey = dateKey(addDays(new Date(), -1))
const weekday = '日一二三四五六'[new Date().getDay()]
const todayLabel = `${todayKey} 周${weekday}`

// 题目按日期固定；如果和昨天撞题，顺延一道，避免连续两天一样。
const question = (() => {
  let index = hash(todayKey) % questions.length
  const previous = hash(yesterdayKey) % questions.length
  if (index === previous) index = (index + 1) % questions.length
  return questions[index]
})()

function loadStore() {
  const fallback = { results: {}, streak: 0, lastCorrect: null }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return {
      results:
        parsed.results && typeof parsed.results === 'object' ? parsed.results : {},
      streak: Number(parsed.streak) || 0,
      lastCorrect:
        typeof parsed.lastCorrect === 'string' ? parsed.lastCorrect : null
    }
  } catch {
    return fallback
  }
}

const store = reactive(loadStore())

// 断签判定：上次答对既不是今天也不是昨天，连续天数归零。
if (
  store.lastCorrect &&
  store.lastCorrect !== todayKey &&
  store.lastCorrect !== yesterdayKey
) {
  store.streak = 0
}

const record = computed(() => store.results[todayKey] || null)
const answered = computed(() => Boolean(record.value))
const picked = computed(() => (record.value ? record.value.pick : null))
const correct = computed(() => record.value?.correct === true)

function optionClass(index) {
  if (!answered.value) return ''
  if (index === question.answer) return 'is-correct'
  if (index === picked.value) return 'is-wrong'
  return 'is-dim'
}

function choose(index) {
  if (answered.value) return

  const ok = index === question.answer
  store.results[todayKey] = { correct: ok, pick: index }

  if (ok) {
    store.streak =
      store.lastCorrect === yesterdayKey ? store.streak + 1 : 1
    store.lastCorrect = todayKey
  } else {
    store.streak = 0
    store.lastCorrect = null
  }

  persist()
}

function persist() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        results: store.results,
        streak: store.streak,
        lastCorrect: store.lastCorrect
      })
    )
  } catch {
    // 隐私模式下可能写不进去，不影响本次答题
  }
}

const history = computed(() =>
  Array.from({ length: 7 }, (_, i) => {
    const key = dateKey(addDays(new Date(), i - 6))
    const item = store.results[key]
    return {
      key,
      state: item ? (item.correct ? 'ok' : 'bad') : 'none',
      label: item ? (item.correct ? '答对' : '答错') : '未作答',
      today: key === todayKey
    }
  })
)

const historyLabel = computed(() =>
  `最近七天：${history.value.map((d) => d.label).join('，')}`
)

const copied = ref(false)
let copiedTimer = null

function shareText() {
  const mark = correct.value ? '🟩 答对了' : '🟥 答错了'
  return [
    `技术档案 · 每日一题 #${todayKey}`,
    `${mark} · 连续 ${store.streak} 天`,
    'https://lmfnode.top/lab'
  ].join('\n')
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    area.remove()
    return ok
  }
}

async function share() {
  const ok = await copyText(shareText())
  if (!ok) return
  copied.value = true
  window.clearTimeout(copiedTimer)
  copiedTimer = window.setTimeout(() => {
    copied.value = false
  }, 1800)
}

onBeforeUnmount(() => {
  window.clearTimeout(copiedTimer)
})
</script>

<style scoped>
.daily {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  column-gap: 22px;
  padding-top: 22px;
  border-top: 1px solid var(--rule-strong);
}

.rail {
  padding-top: 4px;
  text-align: right;
  color: var(--ink-faint);
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px 16px;
}

.streak {
  margin-left: auto;
  color: var(--signal);
}

.daily-q {
  margin-top: 18px;
  font-family: var(--serif);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.7;
  letter-spacing: 0.02em;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 22px;
  list-style: none;
}

.option {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--rule);
  border-radius: 2px;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: border-color 160ms ease, background-color 160ms ease;
}

.option:hover:not(:disabled) {
  border-color: var(--rule-strong);
  background: var(--paper-sunk);
}

.option:disabled {
  cursor: default;
}

.opt-key {
  flex: none;
  padding-top: 1px;
  color: var(--ink-faint);
}

.opt-text {
  flex: 1;
  font-size: 15.5px;
  line-height: 1.8;
}

.option.is-correct {
  border-color: var(--signal);
  background: var(--signal-wash);
}

.option.is-wrong {
  border-color: var(--danger);
}

.option.is-dim {
  color: var(--ink-faint);
}

.mark {
  flex: none;
  padding-top: 3px;
  font-size: 11.5px;
  color: var(--signal);
}

.mark.wrong {
  color: var(--danger);
}

.verdict {
  margin-top: 22px;
  padding-top: 16px;
  border-top: 1px solid var(--rule);
}

.verdict-line {
  margin-bottom: 8px;
  font-size: 14px;
}

.verdict-line.ok {
  color: var(--signal);
}

.verdict-line.bad {
  color: var(--danger);
}

.explain {
  font-size: 15px;
  line-height: 1.9;
  color: var(--ink-mute);
}

.related {
  display: inline-block;
  margin-top: 12px;
  color: var(--signal);
  border-bottom: 1px solid rgba(14, 110, 99, 0.35);
}

.foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid var(--rule);
}

.history {
  display: flex;
  gap: 6px;
}

.hist {
  display: block;
  width: 12px;
  height: 12px;
  border: 1px solid var(--rule-strong);
  border-radius: 1px;
  background: transparent;
}

.hist.ok {
  background: var(--signal);
  border-color: var(--signal);
}

.hist.bad {
  background: var(--danger);
  border-color: var(--danger);
}

.hist.today {
  outline: 1px solid var(--ink);
  outline-offset: 2px;
}

.share {
  padding: 6px 14px;
  font-size: 13px;
}

@media (max-width: 720px) {
  .daily {
    grid-template-columns: minmax(0, 1fr);
  }

  .rail {
    display: none;
  }

  .streak {
    margin-left: 0;
  }

  .daily-q {
    margin-top: 14px;
    font-size: 18px;
  }
}
</style>
