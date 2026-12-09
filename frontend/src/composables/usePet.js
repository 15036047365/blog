import { reactive } from 'vue'

// 桌宠的可见性和位置是全局共享的：桌宠组件负责读写，实验室页面负责开关。
const STORAGE_KEY = 'blog.pet.v1'

const state = reactive({
  visible: true,
  x: null,
  y: null
})

try {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) {
    const saved = JSON.parse(raw)
    if (typeof saved.visible === 'boolean') state.visible = saved.visible
    if (Number.isFinite(saved.x)) state.x = saved.x
    if (Number.isFinite(saved.y)) state.y = saved.y
  }
} catch {
  // 存储不可用时使用默认值
}

export function usePet() {
  return state
}

export function savePet() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ visible: state.visible, x: state.x, y: state.y })
    )
  } catch {
    // 隐私模式下可能写不进去，不影响本次会话
  }
}
