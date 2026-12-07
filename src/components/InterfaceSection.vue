<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import PhoneMockup from './PhoneMockup.vue'
import homeShot from '../assets/media/screens/campus-home.webp'
import scheduleShot from '../assets/media/screens/schedule.webp'
import addCourseShot from '../assets/media/screens/add-course.webp'
import mapShot from '../assets/media/screens/campus-map.webp'
import assistantShot from '../assets/media/screens/ai-assistant.webp'
import profileShot from '../assets/media/screens/profile.webp'

const screens = [
  {
    num: '01',
    name: '校园首页',
    en: 'CAMPUS HOME',
    desc: '通知、活动与校园资讯，在一个首页汇聚。',
    image: homeShot,
    alt: '智校通校园首页界面截图',
    theme: 'paper',
  },
  {
    num: '02',
    name: '课程表',
    en: 'SCHEDULE',
    desc: '按周查看课程安排，快速掌握时间与地点。',
    image: scheduleShot,
    alt: '智校通课程表界面截图',
    theme: 'stone',
  },
  {
    num: '03',
    name: '添加课程',
    en: 'ADD COURSE',
    desc: '填写课程、教师与时间，建立个人课表。',
    image: addCourseShot,
    alt: '智校通添加课程界面截图',
    theme: 'violet',
  },
  {
    num: '04',
    name: '校园地图',
    en: 'CAMPUS MAP',
    desc: '查找校内地点，查看步行路线与距离。',
    image: mapShot,
    alt: '智校通校园地图界面截图',
    theme: 'ink',
  },
  {
    num: '05',
    name: 'AI 助手',
    en: 'AI ASSISTANT',
    desc: '用对话查询课程、图书馆与校园服务。',
    image: assistantShot,
    alt: '智校通 AI 助手界面截图',
    theme: 'paper',
  },
  {
    num: '06',
    name: '个人中心',
    en: 'PROFILE',
    desc: '课程、收藏与个人设置，集中管理。',
    image: profileShot,
    alt: '智校通个人中心界面截图',
    theme: 'stone',
  },
]

const activeIndex = ref(-1)
const selected = computed(() => screens[activeIndex.value] ?? null)

const openLightbox = (index) => {
  activeIndex.value = index
}

const closeLightbox = () => {
  activeIndex.value = -1
}

const showPrev = () => {
  activeIndex.value = (activeIndex.value - 1 + screens.length) % screens.length
}

const showNext = () => {
  activeIndex.value = (activeIndex.value + 1) % screens.length
}

const onKeydown = (event) => {
  if (!selected.value) return
  if (event.key === 'Escape') closeLightbox()
  if (event.key === 'ArrowLeft') showPrev()
  if (event.key === 'ArrowRight') showNext()
}

watch(selected, (value) => {
  document.body.classList.toggle('lightbox-locked', Boolean(value))
})

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.classList.remove('lightbox-locked')
})
</script>

<template>
  <section id="interface" class="section section--lilac interface">
    <div class="interface-bg" aria-hidden="true">
      <span>INTERFACE</span>
      <div class="interface-grid"></div>
    </div>

    <div class="container">
      <header class="section-top">
        <div class="section-kicker">
          <span class="section-num">04</span>
          <span class="section-kicker__line"></span>
          <span>REAL INTERFACE</span>
        </div>
        <p class="section-top__note">
          6 个真实应用界面。<br />
          来自 Android 版本智校通。
        </p>
      </header>

      <div class="interface-heading" v-reveal>
        <h2 class="display-heading">
          <span>先让界面有呼吸，</span>
          <em>再让内容长出来。</em>
        </h2>
        <div class="interface-heading__aside">
          <p>
            以下画面来自智校通 Android 应用的真实运行界面，覆盖校园首页、课程表、添加课程、校园地图、AI 助手与个人中心。点击任意箭头可查看完整大图。
          </p>
          <span class="interface-stamp">REAL APP UI · 06 SCREENS</span>
        </div>
      </div>

      <div class="ui-gallery">
        <article
          v-for="(screen, index) in screens"
          :key="screen.num"
          class="ui-card"
          :class="`ui-card--${screen.theme}`"
          v-reveal="(index % 3) * 80"
        >
          <div class="ui-card__top">
            <span class="ui-card__num">{{ screen.num }}</span>
            <span class="ui-card__en">{{ screen.en }}</span>
            <span class="ui-card__badge">真实界面</span>
          </div>

          <div class="ui-card__stage">
            <span class="ui-card__halo" aria-hidden="true"></span>
            <span class="ui-card__coords ui-card__coords--tl" aria-hidden="true">X / 0{{ index + 1 }}</span>
            <span class="ui-card__coords ui-card__coords--br" aria-hidden="true">Y / 2026</span>
            <PhoneMockup :image="screen.image" :alt="screen.alt" compact />
          </div>

          <div class="ui-card__bottom">
            <div>
              <h3>{{ screen.name }}</h3>
              <p>{{ screen.desc }}</p>
            </div>
            <button
              type="button"
              class="ui-card__arrow"
              :aria-label="`查看${screen.name}完整截图`"
              @click="openLightbox(index)"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 16 16 4M7 4h9v9" fill="none" stroke="currentColor" stroke-width="1.3" />
              </svg>
            </button>
          </div>
        </article>
      </div>

      <p class="ui-gallery-hint">
        <span aria-hidden="true">←</span> 横向滑动浏览全部 6 个界面 <span aria-hidden="true">→</span>
      </p>

      <div class="interface-footer" v-reveal>
        <div class="interface-footer__left">
          <span>REAL INTERFACE</span>
          <p>6 个 Android 应用界面</p>
        </div>
        <div class="interface-footer__line"></div>
        <div class="interface-footer__right">
          <span>素材状态</span>
          <p>真实运行截图 · 点击箭头查看大图</p>
        </div>
        <span class="interface-footer__mark" aria-hidden="true">✳</span>
      </div>
    </div>

    <Teleport to="body">
      <Transition name="lightbox">
        <div
          v-if="selected"
          class="lightbox"
          role="dialog"
          aria-modal="true"
          :aria-label="`${selected.name}截图大图`"
          @click.self="closeLightbox"
        >
          <div class="lightbox__top">
            <div>
              <span>REAL APP UI / {{ selected.num }}</span>
              <strong>{{ selected.name }}</strong>
            </div>
            <span class="lightbox__count">{{ selected.num }} / {{ String(screens.length).padStart(2, '0') }}</span>
            <button type="button" class="lightbox__close" aria-label="关闭大图" @click="closeLightbox">
              <span></span><span></span>
            </button>
          </div>

          <div class="lightbox__stage">
            <button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="上一张界面" @click="showPrev">
              ←
            </button>
            <img :src="selected.image" :alt="selected.alt" class="lightbox__image" />
            <button type="button" class="lightbox__nav lightbox__nav--next" aria-label="下一张界面" @click="showNext">
              →
            </button>
          </div>

          <div class="lightbox__caption">
            <p>{{ selected.desc }}</p>
            <span>真实运行截图 · 非概念稿</span>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
