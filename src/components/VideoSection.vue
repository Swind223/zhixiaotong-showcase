<script setup>
import { ref } from 'vue'

const showNotice = ref(false)
</script>

<template>
  <section id="film" class="section section--paper film">
    <div class="container">
      <header class="section-top">
        <div class="section-kicker">
          <span class="section-num">03</span>
          <span class="section-kicker__line"></span>
          <span>DEMO FILM</span>
        </div>
        <p class="section-top__note">
          演示视频尚未制作。<br />
          此区域为正式影像预留。
        </p>
      </header>

      <div class="film-layout">
        <div class="film-copy" v-reveal>
          <p class="overline">MOTION / 项目影像</p>
          <h2 class="display-heading">
            <span>让产品自己说话，</span>
            <em>视频稍后登场。</em>
          </h2>
          <p class="film-copy__text">
            这里将承载智校通的完整演示：从打开应用的第一秒，到核心流程的真实操作。视频仍在筹备中，因此我们不使用任何虚构画面填充。
          </p>
          <div class="film-meta">
            <div><span>FORMAT</span><strong>16 : 9</strong></div>
            <div><span>DURATION</span><strong>— : —</strong></div>
            <div><span>STATUS</span><strong class="pending">待制作</strong></div>
          </div>
        </div>

        <div class="film-visual" v-reveal="120">
          <div class="video-shell" :class="{ 'has-notice': showNotice }">
            <div class="video-shell__top">
              <span>DEMO REEL</span>
              <span class="video-shell__status"><i></i> PENDING</span>
            </div>

            <div class="video-orbit" aria-hidden="true">
              <span class="video-orbit__ring ring-a"></span>
              <span class="video-orbit__ring ring-b"></span>
              <span class="video-orbit__ring ring-c"></span>
              <span class="video-orbit__core"></span>
              <span class="video-orbit__cross cross-a">+</span>
              <span class="video-orbit__cross cross-b">+</span>
            </div>

            <div class="video-center">
              <button
                class="play-button"
                type="button"
                aria-label="查看演示视频状态"
                @click="showNotice = !showNotice"
              >
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M12.5 9.5 24 16l-11.5 6.5v-13Z" fill="currentColor" />
                </svg>
              </button>
              <p class="video-center__title">VIDEO&nbsp;PLACEHOLDER</p>
              <p class="video-center__sub">演示视频筹备中</p>
            </div>

            <Transition name="toast">
              <div v-if="showNotice" class="video-toast" role="status">
                <span>!</span>
                <p>该区域为视频预留位，正式演示视频将在后续内容阶段制作并上传。</p>
                <button type="button" aria-label="关闭提示" @click="showNotice = false">×</button>
              </div>
            </Transition>

            <div class="video-shell__bottom">
              <span class="video-timeline"><i></i></span>
              <span>00:00 / —:—</span>
              <span class="video-shell__size">16:9</span>
            </div>
          </div>

          <div class="film-caption">
            <span>FIG. 03 — 视频区域预留</span>
            <span>无虚构影像内容</span>
          </div>
        </div>
      </div>

      <div class="storyboard" v-reveal="80">
        <article v-for="(item, index) in ['开场 · 建立语境', '演示 · 核心流程', '收束 · 项目愿景']" :key="item">
          <span class="storyboard__index">0{{ index + 1 }}</span>
          <div class="storyboard__thumb" aria-hidden="true">
            <i></i><i></i><i></i>
          </div>
          <div class="storyboard__meta">
            <strong>{{ item }}</strong>
            <span>待制作</span>
          </div>
        </article>
        <p class="storyboard__note">
          <span>STORYBOARD</span>
          分镜与脚本将在视频制作阶段补充。
        </p>
      </div>
    </div>
  </section>
</template>
