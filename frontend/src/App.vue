<template>
  <div class="app">
    <ParticlesBackground />
    <CursorWords />
    <AppHeader />
    <main class="page">
      <router-view />
    </main>
    <AppFooter />
    <BlogPet v-if="showPet" />
  </div>
</template>

<script setup>
import { defineAsyncComponent, onMounted, ref } from 'vue'
import ParticlesBackground from '@/components/ParticlesBackground.vue'
import CursorWords from '@/components/CursorWords.vue'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

// 桌宠按需加载，且在桌面端空闲时再挂载：首屏和手机端都不为它付费
const BlogPet = defineAsyncComponent(() => import('@/components/BlogPet.vue'))
const showPet = ref(false)

onMounted(() => {
  if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return

  const mount = () => {
    showPet.value = true
  }

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(mount, { timeout: 2500 })
  } else {
    window.setTimeout(mount, 1200)
  }
})
</script>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>
