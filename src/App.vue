<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectSection from './components/ProjectSection.vue'
import FeatureSection from './components/FeatureSection.vue'
import VideoSection from './components/VideoSection.vue'
import InterfaceSection from './components/InterfaceSection.vue'
import TechSection from './components/TechSection.vue'
import TechDossier from './components/TechDossier.vue'
import DeckSection from './components/DeckSection.vue'
import SiteFooter from './components/SiteFooter.vue'

const progress = ref(0)

const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', updateProgress)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('resize', updateProgress)
})
</script>

<template>
  <div class="site-shell">
    <div
      class="scroll-progress"
      :style="{ transform: `scaleX(${progress})` }"
      aria-hidden="true"
    ></div>
    <SiteHeader />
    <main>
      <HeroSection />
      <ProjectSection />
      <FeatureSection />
      <VideoSection />
      <InterfaceSection />
      <TechSection />
      <TechDossier />
      <DeckSection />
    </main>
    <SiteFooter />
  </div>
</template>
