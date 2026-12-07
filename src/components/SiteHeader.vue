<script setup>
import { onBeforeUnmount, ref, watch } from 'vue'

const scrolled = ref(false)
const menuOpen = ref(false)

const navItems = [
  { label: '项目', en: 'PROJECT', href: '#project' },
  { label: '功能', en: 'FEATURES', href: '#features' },
  { label: '影像', en: 'FILM', href: '#film' },
  { label: '界面', en: 'INTERFACE', href: '#interface' },
  { label: '技术', en: 'TECH', href: '#tech' },
  { label: '资料', en: 'DECK', href: '#deck' },
]

const onScroll = () => {
  scrolled.value = window.scrollY > 24
}

const closeMenu = () => {
  menuOpen.value = false
}

watch(menuOpen, (open) => {
  document.body.classList.toggle('menu-locked', open)
})

window.addEventListener('scroll', onScroll, { passive: true })
onScroll()

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.body.classList.remove('menu-locked')
})
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled, 'is-open': menuOpen }">
    <div class="header-inner">
      <a class="brand" href="#top" aria-label="智校通项目展示首页" @click="closeMenu">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M8 9.5h16v4H16.5V24h-5V13.5H8v-4Z" fill="currentColor" />
            <circle cx="23.2" cy="22.6" r="3.2" fill="#6757ff" />
          </svg>
        </span>
        <span class="brand-type">
          <strong>智校通</strong>
          <small>ZHI XIAO TONG</small>
        </span>
      </a>

      <nav class="desktop-nav" aria-label="主导航">
        <a v-for="item in navItems" :key="item.href" :href="item.href" class="nav-link">
          <span>{{ item.label }}</span>
          <small>{{ item.en }}</small>
        </a>
      </nav>

      <div class="header-actions">
        <a class="header-cta" href="#project">
          项目概览
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4" />
          </svg>
        </a>
        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? '关闭菜单' : '打开菜单'"
          @click="menuOpen = !menuOpen"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </header>

  <Transition name="menu-fade">
    <div v-if="menuOpen" id="mobile-menu" class="mobile-menu">
      <div class="mobile-menu__inner">
        <p class="mobile-menu__eyebrow">PROJECT INDEX / 2026</p>
        <nav aria-label="移动端导航">
          <a
            v-for="(item, index) in navItems"
            :key="item.href"
            :href="item.href"
            class="mobile-menu__link"
            @click="closeMenu"
          >
            <span class="mobile-menu__num">0{{ index + 1 }}</span>
            <span>{{ item.label }}</span>
            <small>{{ item.en }}</small>
          </a>
        </nav>
        <div class="mobile-menu__footer">
          <span>智校通 · 项目展示档案</span>
          <span>SHOWCASE / V1.0</span>
        </div>
      </div>
    </div>
  </Transition>
</template>
