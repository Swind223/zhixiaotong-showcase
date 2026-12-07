<script setup>
import { ref } from 'vue'
import demoVideo from '../assets/media/video/zhixiaotong-campus-day.mp4'
import videoPoster from '../assets/media/video/zhixiaotong-campus-day-poster.webp'

const videoEl = ref(null)
const hasStarted = ref(false)

const chapters = [
  {
    time: '00:18',
    seconds: 18.5,
    title: '课前 · 添加课程',
    desc: '把高等数学加进课表',
  },
  {
    time: '00:45',
    seconds: 45.5,
    title: '出发前 · 问问小智',
    desc: '今天有哪些课程？',
  },
  {
    time: '00:55',
    seconds: 55.5,
    title: '去图书馆 · 步行路线',
    desc: '校园地图与步行指引',
  },
  {
    time: '01:17',
    seconds: 77,
    title: '课余 · 校园动态',
    desc: '看看本周校园活动',
  },
]

const playVideo = () => {
  videoEl.value?.play().catch(() => {})
}

const markStarted = () => {
  hasStarted.value = true
}

const seekTo = (chapter) => {
  const player = videoEl.value
  if (!player) return
  player.currentTime = chapter.seconds
  player.scrollIntoView({ behavior: 'smooth', block: 'center' })
  player.play().catch(() => {})
}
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
          真实项目演示视频。<br />
          01:50 · 16:9 · 含音频
        </p>
      </header>

      <div class="film-layout">
        <div class="film-copy" v-reveal>
          <p class="overline">MOTION / 项目影像</p>
          <h2 class="display-heading">
            <span>从早课到自习，</span>
            <em>走过校园的一天。</em>
          </h2>
          <p class="film-copy__text">
            一段 1 分 50 秒的项目演示。从添加课程、查看课表，到向小智提问、沿地图前往图书馆，跟随真实界面走完校园里的一天。
          </p>
          <div class="film-meta">
            <div><span>FORMAT</span><strong>16 : 9</strong></div>
            <div><span>DURATION</span><strong>01 : 50</strong></div>
            <div><span>STATUS</span><strong class="is-live">已上线</strong></div>
          </div>
        </div>

        <div class="film-visual" v-reveal="120">
          <div class="video-shell">
            <div class="video-shell__top">
              <span>DEMO REEL / 从早课到自习</span>
              <span class="video-shell__status is-live"><i></i> READY TO PLAY</span>
            </div>

            <div class="video-player">
              <video
                id="demo-video"
                ref="videoEl"
                class="video-player__el"
                :poster="videoPoster"
                :controls="hasStarted"
                playsinline
                preload="metadata"
                aria-label="智校通项目演示视频：从早课到自习"
                @play="markStarted"
              >
                <source :src="demoVideo" type="video/mp4" />
                你的浏览器不支持 HTML5 视频播放。
              </video>

              <button
                v-if="!hasStarted"
                type="button"
                class="video-cover"
                aria-label="播放智校通项目演示视频"
                @click="playVideo"
              >
                <span class="video-cover__shade" aria-hidden="true"></span>
                <span class="video-cover__play">
                  <svg viewBox="0 0 32 32" aria-hidden="true">
                    <path d="M12.5 9.5 24 16l-11.5 6.5v-13Z" fill="currentColor" />
                  </svg>
                </span>
                <span class="video-cover__label">PLAY THE FILM</span>
                <span class="video-cover__note">01:50 · 真实项目演示</span>
              </button>
            </div>

            <div class="video-shell__bottom">
              <span>REAL PRODUCT WALKTHROUGH</span>
              <span>1080P · STEREO</span>
              <span class="video-shell__size">16:9</span>
            </div>
          </div>

          <div class="film-caption">
            <span>FIG. 03 — 真实项目演示</span>
            <span>《从早课到自习》· 01:50</span>
          </div>
        </div>
      </div>

      <div class="video-chapters" v-reveal="80">
        <div class="video-chapters__head">
          <span>CHAPTERS / 04</span>
          <p>点击章节，从对应片段开始播放。</p>
        </div>
        <button
          v-for="chapter in chapters"
          :key="chapter.time"
          type="button"
          class="chapter-card"
          :aria-label="`播放 ${chapter.time} ${chapter.title}`"
          @click="seekTo(chapter)"
        >
          <span class="chapter-card__time">{{ chapter.time }}</span>
          <span class="chapter-card__play" aria-hidden="true">
            <svg viewBox="0 0 20 20">
              <path d="M7 4.5 15 10l-8 5.5v-11Z" fill="currentColor" />
            </svg>
          </span>
          <strong>{{ chapter.title }}</strong>
          <span class="chapter-card__desc">{{ chapter.desc }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
