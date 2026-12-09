<template>
  <div class="shell">
    <div class="lab">
      <header class="lab-head">
        <p class="mono lab-kicker">LAB / 附页</p>
        <h1 class="lab-title">实验室</h1>
        <p class="lab-desc">
          正文之外的一点小东西。全部在浏览器里运行，不上传任何数据。
        </p>
      </header>

      <DailyQuiz class="quiz" />

      <section class="pet-note">
        <h2 class="rule-title">桌面档案员</h2>
        <p class="pet-desc">
          右下角值班的那张小卡片。只在桌面端加载，位置和开关都保存在本机浏览器。
          收起后可以在这里叫回来。
        </p>
        <button type="button" class="btn pet-toggle" @click="togglePet">
          {{ pet.visible ? '收起桌宠' : '唤醒桌宠' }}
        </button>
      </section>
    </div>
  </div>
</template>

<script setup>
import DailyQuiz from '@/components/DailyQuiz.vue'
import { usePet, savePet } from '@/composables/usePet'

const pet = usePet()

function togglePet() {
  pet.visible = !pet.visible
  savePet()
}
</script>

<style scoped>
.lab {
  max-width: var(--measure);
  margin: 0 auto;
}

.lab-head {
  padding-bottom: 4px;
}

.lab-kicker {
  letter-spacing: 0.14em;
}

.lab-title {
  margin-top: 10px;
  font-family: var(--serif);
  font-size: clamp(23px, 3.2vw, 30px);
  font-weight: 600;
  letter-spacing: 0.04em;
}

.lab-desc {
  max-width: var(--measure);
  margin-top: 12px;
  font-size: 15px;
  line-height: 1.9;
  color: var(--ink-mute);
}

.quiz {
  margin-top: 30px;
}

.pet-note {
  margin-top: 64px;
}

.pet-desc {
  margin-top: 16px;
  font-size: 15px;
  line-height: 1.9;
  color: var(--ink-mute);
}

.pet-toggle {
  margin-top: 18px;
}
</style>
