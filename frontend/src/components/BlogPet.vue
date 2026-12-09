<template>
  <div
    v-if="pet.visible"
    class="pet-wrap"
    :class="{ sleeping, dragging }"
    :style="petStyle"
  >
    <transition name="bubble">
      <div
        v-if="line"
        class="bubble"
        :class="{ below: bubbleBelow }"
        role="status"
      >
        <p>{{ line }}</p>
        <span class="bubble-tail" aria-hidden="true"></span>
      </div>
    </transition>

    <div
      ref="rootRef"
      class="pet"
      role="button"
      tabindex="0"
      aria-label="档案员桌宠：点击说一句话，按住可以拖动，右上角可以收起"
      @pointerdown="onPointerDown"
      @click="onClick"
      @keydown.enter.prevent="onKeyActivate"
      @keydown.space.prevent="onKeyActivate"
    >
      <svg
        class="pet-svg"
        viewBox="0 0 96 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <!-- 手脚 -->
        <path class="limb" d="M22 61C16 59 14 54 14 50" />
        <path class="limb" d="M78 61C84 59 86 54 86 50" />
        <path class="limb" d="M36 82V89" />
        <path class="limb" d="M60 82V89" />
        <path class="limb" d="M32 89H40" />
        <path class="limb" d="M56 89H64" />

        <!-- 档案卡片本体 -->
        <path
          class="card"
          d="M28 20H60L78 38V76C78 79.3 75.3 82 72 82H28C24.7 82 22 79.3 22 76V26C22 22.7 24.7 20 28 20Z"
          fill="var(--paper-sunk)"
          stroke="var(--ink)"
          stroke-width="2.5"
          stroke-linejoin="round"
        />
        <path
          class="fold"
          d="M60 20V38H78Z"
          fill="var(--paper)"
          stroke="var(--ink)"
          stroke-width="2.5"
          stroke-linejoin="round"
        />

        <!-- 档案签 -->
        <path
          d="M33 20V35L38.5 30.5L44 35V20Z"
          fill="var(--signal)"
          opacity="0.85"
        />

        <!-- 索引线 -->
        <path
          d="M31 68H45M31 73H39"
          stroke="var(--rule-strong)"
          stroke-width="2"
          stroke-linecap="round"
        />
        <rect x="63" y="67" width="8" height="8" rx="1" fill="var(--signal)" opacity="0.8" />

        <!-- 表情 -->
        <g class="eyes">
          <ellipse cx="39" cy="49" rx="3.2" ry="3.8" fill="var(--ink)" />
          <ellipse cx="57" cy="49" rx="3.2" ry="3.8" fill="var(--ink)" />
        </g>
        <path
          d="M44 59C46 61.5 50 61.5 52 59"
          stroke="var(--ink)"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>

      <span class="sleep-z" aria-hidden="true">z</span>
    </div>

    <button
      type="button"
      class="pet-close"
      aria-label="收起桌宠"
      @click="hide"
    >×</button>
  </div>
</template>

<script setup>
import {
  computed,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  watch
} from 'vue'
import { useRoute } from 'vue-router'
import { usePet, savePet } from '@/composables/usePet'

const PET_W = 96
const PET_H = 104
const EDGE = 8
const GREET_KEY = 'blog.pet.greet.v1'
const SLEEP_AFTER = 45000
const LINE_DURATION = 4200

const route = useRoute()
const pet = usePet()

const rootRef = ref(null)
const dragging = ref(false)
const sleeping = ref(false)
const line = ref('')

const pos = reactive({ x: pet.x, y: pet.y })

const petStyle = computed(() => {
  if (pos.x == null || pos.y == null) {
    // 抬高一点，滚到页底时不压住页脚右侧的访问统计
    return { right: '28px', bottom: '88px' }
  }
  return { left: `${pos.x}px`, top: `${pos.y}px` }
})

// 靠近顶部时气泡改到下方，避免顶出屏幕
const bubbleBelow = computed(() => pos.y != null && pos.y < 120)

const LINES = {
  Home: ['首页的档案都编好号了。', '今天想翻哪一份？', '我在这儿，不吵你。'],
  PostDetail: ['这篇我读过三遍。', '有不懂的，可以点页头的 AI 助手。', '记得看到最后。'],
  About: ['第 01 号档案：李孟飞。', '这一页写的是我的主人。'],
  Chat: ['AI 助手在隔壁。', '问它不如问我……算了，还是问它吧。'],
  Lab: ['今日一题，做了吗？', '实验室的灯一直亮着。'],
  default: ['需要找哪份档案？', '已归档。', '轻点一下就好，我怕痒。']
}

let lastLine = ''
let lineTimer = null
let sleepTimer = null
let greetTimer = null

function todayKey() {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function pickLine() {
  const pool = LINES[route.name] || LINES.default
  let next = pool[Math.floor(Math.random() * pool.length)]
  if (pool.length > 1 && next === lastLine) {
    next = pool[(pool.indexOf(next) + 1) % pool.length]
  }
  lastLine = next
  return next
}

function speak(text) {
  sleeping.value = false
  scheduleSleep()

  line.value = text || pickLine()
  window.clearTimeout(lineTimer)
  lineTimer = window.setTimeout(() => {
    line.value = ''
  }, LINE_DURATION)
}

function scheduleSleep() {
  window.clearTimeout(sleepTimer)
  sleepTimer = window.setTimeout(() => {
    sleeping.value = true
  }, SLEEP_AFTER)
}

function wake() {
  if (!sleeping.value) return
  sleeping.value = false
  scheduleSleep()
}

function clamp(x, y) {
  const maxX = Math.max(EDGE, window.innerWidth - PET_W - EDGE)
  const maxY = Math.max(EDGE, window.innerHeight - PET_H - EDGE)
  return {
    x: Math.min(Math.max(EDGE, x), maxX),
    y: Math.min(Math.max(EDGE, y), maxY)
  }
}

let dragState = null

function onPointerDown(event) {
  if (event.pointerType === 'mouse' && event.button !== 0) return

  wake()

  const rect = rootRef.value.getBoundingClientRect()
  dragState = {
    startX: event.clientX,
    startY: event.clientY,
    originX: rect.left,
    originY: rect.top,
    moved: false
  }

  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
  event.preventDefault()
}

function onPointerMove(event) {
  if (!dragState) return

  const dx = event.clientX - dragState.startX
  const dy = event.clientY - dragState.startY

  if (!dragState.moved && Math.hypot(dx, dy) > 4) {
    dragState.moved = true
    dragging.value = true
  }

  if (!dragState.moved) return

  const next = clamp(dragState.originX + dx, dragState.originY + dy)
  pos.x = next.x
  pos.y = next.y
}

function onPointerUp() {
  if (!dragState) return

  const moved = dragState.moved
  dragState = null
  dragging.value = false
  stopDragListeners()

  if (moved) {
    pet.x = pos.x
    pet.y = pos.y
    savePet()
  } else {
    speak()
  }
}

function stopDragListeners() {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
}

function onKeyActivate() {
  speak()
}

// 鼠标点击已经由 pointerup 处理；这里只接辅助技术产生的虚拟点击（detail 为 0）
function onClick(event) {
  if (event.detail === 0) speak()
}

function onResize() {
  if (pos.x == null || pos.y == null) return
  const next = clamp(pos.x, pos.y)
  pos.x = next.x
  pos.y = next.y
}

function hide() {
  pet.visible = false
  savePet()
}

function maybeGreet() {
  let last = ''
  try {
    last = localStorage.getItem(GREET_KEY) || ''
  } catch {
    return
  }
  if (last === todayKey()) return

  greetTimer = window.setTimeout(() => {
    if (!pet.visible) return
    speak('今天也来翻档案了。')
    try {
      localStorage.setItem(GREET_KEY, todayKey())
    } catch {
      // 忽略
    }
  }, 1200)
}

watch(
  () => pet.visible,
  (visible) => {
    if (visible) {
      scheduleSleep()
      if (pos.x != null && pos.y != null) {
        const next = clamp(pos.x, pos.y)
        pos.x = next.x
        pos.y = next.y
      }
    } else {
      window.clearTimeout(lineTimer)
      window.clearTimeout(sleepTimer)
      line.value = ''
      dragging.value = false
    }
  }
)

onMounted(() => {
  window.addEventListener('resize', onResize)

  if (pos.x != null && pos.y != null) {
    const next = clamp(pos.x, pos.y)
    pos.x = next.x
    pos.y = next.y
  }

  scheduleSleep()
  maybeGreet()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  stopDragListeners()
  window.clearTimeout(lineTimer)
  window.clearTimeout(sleepTimer)
  window.clearTimeout(greetTimer)
})
</script>

<style scoped>
.pet-wrap {
  position: fixed;
  z-index: 90;
  width: 96px;
  height: 104px;
  pointer-events: none;
}

.pet {
  position: relative;
  width: 88px;
  height: 96px;
  margin: 4px auto 0;
  cursor: grab;
  pointer-events: auto;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}

.pet:focus-visible {
  outline: 2px solid var(--signal);
  outline-offset: 2px;
  border-radius: 2px;
}

.pet-wrap.dragging .pet {
  cursor: grabbing;
}

.pet-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  animation: pet-float 4.6s ease-in-out infinite;
}

.limb {
  stroke: var(--ink);
  stroke-width: 2.5;
  stroke-linecap: round;
}

.eyes {
  transform-box: fill-box;
  transform-origin: center;
  animation: pet-blink 5.4s ease-in-out infinite;
}

.pet-wrap.sleeping .eyes {
  animation: none;
  transform: scaleY(0.12);
}

.sleep-z {
  position: absolute;
  top: -10px;
  right: 10px;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--ink-faint);
  opacity: 0;
  pointer-events: none;
}

.pet-wrap.sleeping .sleep-z {
  opacity: 1;
  animation: z-float 2.8s ease-in-out infinite;
}

.bubble {
  position: absolute;
  right: 0;
  bottom: calc(100% + 12px);
  width: max-content;
  max-width: 232px;
  padding: 9px 12px;
  border: 1px solid var(--rule-strong);
  border-radius: 2px;
  background: var(--paper);
  color: var(--ink);
  font-size: 13px;
  line-height: 1.65;
  pointer-events: auto;
}

.bubble.below {
  bottom: auto;
  top: calc(100% + 12px);
}

.bubble-tail {
  position: absolute;
  right: 22px;
  bottom: -5px;
  width: 8px;
  height: 8px;
  background: var(--paper);
  border-right: 1px solid var(--rule-strong);
  border-bottom: 1px solid var(--rule-strong);
  transform: rotate(45deg);
}

.bubble.below .bubble-tail {
  bottom: auto;
  top: -5px;
  border-right: 0;
  border-bottom: 0;
  border-top: 1px solid var(--rule-strong);
  border-left: 1px solid var(--rule-strong);
}

.bubble-enter-active,
.bubble-leave-active {
  transition: opacity 160ms ease, transform 160ms ease;
}

.bubble-enter-from,
.bubble-leave-to {
  opacity: 0;
  transform: translateY(4px);
}

.pet-close {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 1px solid var(--rule-strong);
  border-radius: 2px;
  background: var(--paper);
  color: var(--ink-mute);
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  opacity: 0;
  pointer-events: auto;
  transition: opacity 140ms ease, border-color 140ms ease;
}

.pet-wrap:hover .pet-close,
.pet-close:focus-visible {
  opacity: 1;
}

.pet-close:hover {
  border-color: var(--ink);
  color: var(--ink);
}

@keyframes pet-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3px);
  }
}

@keyframes pet-blink {
  0%,
  92%,
  100% {
    transform: scaleY(1);
  }
  94%,
  96% {
    transform: scaleY(0.1);
  }
}

@keyframes z-float {
  0%,
  100% {
    transform: translateY(0);
    opacity: 0.35;
  }
  50% {
    transform: translateY(-5px);
    opacity: 0.8;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pet-svg,
  .eyes,
  .pet-wrap.sleeping .sleep-z,
  .bubble-enter-active,
  .bubble-leave-active {
    animation: none;
    transition: none;
  }
}
</style>
