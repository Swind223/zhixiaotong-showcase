<script setup>
import PhoneMockup from './PhoneMockup.vue'

const screens = [
  {
    num: '01',
    variant: 'home',
    name: '首页概念',
    en: 'HOME / OVERVIEW',
    desc: '以清晰的信息层级，承接校园日常的第一眼。',
    theme: 'paper',
  },
  {
    num: '02',
    variant: 'services',
    name: '服务页概念',
    en: 'SERVICE / DIRECTORY',
    desc: '用模块化网格，为高频服务建立秩序。',
    theme: 'violet',
  },
  {
    num: '03',
    variant: 'notice',
    name: '消息页概念',
    en: 'NOTICE / UPDATES',
    desc: '让重要信息拥有更好的阅读节奏。',
    theme: 'ink',
  },
  {
    num: '04',
    variant: 'profile',
    name: '个人页概念',
    en: 'PROFILE / PERSONAL',
    desc: '在克制之中，留下属于每个人的空间。',
    theme: 'stone',
  },
]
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
          <span>INTERFACE CONCEPT</span>
        </div>
        <p class="section-top__note">
          界面版式占位。<br />
          非真实 APP 截图。
        </p>
      </header>

      <div class="interface-heading" v-reveal>
        <h2 class="display-heading">
          <span>先让界面有呼吸，</span>
          <em>再让内容长出来。</em>
        </h2>
        <div class="interface-heading__aside">
          <p>
            以下画面为展示站设计的界面概念占位，用于呈现版式、比例与视觉气质，不是智校通真实运行截图。正式界面将在后续阶段接入。
          </p>
          <span class="interface-stamp">CONCEPT ONLY</span>
        </div>
      </div>

      <div class="ui-gallery">
        <article
          v-for="(screen, index) in screens"
          :key="screen.num"
          class="ui-card"
          :class="`ui-card--${screen.theme}`"
          v-reveal="index * 80"
        >
          <div class="ui-card__top">
            <span class="ui-card__num">{{ screen.num }}</span>
            <span class="ui-card__en">{{ screen.en }}</span>
            <span class="ui-card__badge">界面占位</span>
          </div>

          <div class="ui-card__stage">
            <span class="ui-card__halo" aria-hidden="true"></span>
            <span class="ui-card__coords ui-card__coords--tl" aria-hidden="true">X / 0{{ index + 1 }}</span>
            <span class="ui-card__coords ui-card__coords--br" aria-hidden="true">Y / 2026</span>
            <PhoneMockup :variant="screen.variant" compact />
          </div>

          <div class="ui-card__bottom">
            <div>
              <h3>{{ screen.name }}</h3>
              <p>{{ screen.desc }}</p>
            </div>
            <span class="ui-card__arrow" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M4 16 16 4M7 4h9v9" fill="none" stroke="currentColor" stroke-width="1.3" />
              </svg>
            </span>
          </div>
        </article>
      </div>

      <div class="interface-footer" v-reveal>
        <div class="interface-footer__left">
          <span>UI LANGUAGE</span>
          <p>浅灰 · 暖白 · 蓝紫</p>
        </div>
        <div class="interface-footer__line"></div>
        <div class="interface-footer__right">
          <span>素材状态</span>
          <p>真实截图待接入 · 当前仅作视觉示意</p>
        </div>
        <span class="interface-footer__mark" aria-hidden="true">✳</span>
      </div>
    </div>
  </section>
</template>
