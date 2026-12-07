<script setup>
import PhoneMockup from './PhoneMockup.vue'
import homeShot from '../assets/media/screens/campus-home.webp'
</script>

<template>
  <section id="top" class="hero">
    <div class="hero-backdrop" aria-hidden="true">
      <div class="hero-grid"></div>
      <div class="hero-glow hero-glow--one"></div>
      <div class="hero-glow hero-glow--two"></div>
      <span class="hero-ghost">ZXT</span>
    </div>

    <div class="hero-topline container">
      <span class="hero-index"><i></i> PROJECT COVER / 01</span>
      <span class="hero-topline__right">PORTFOLIO · 2026</span>
    </div>

    <div class="hero-main container">
      <div class="hero-copy">
        <p class="hero-eyebrow">
          <span class="eyebrow-dot"></span>
          SMART CAMPUS · ANDROID APPLICATION
        </p>

        <h1 class="hero-title" aria-label="智校通">
          <span class="hero-title__cn">智校通</span>
          <span class="hero-title__en">ZHI&nbsp;XIAO&nbsp;TONG</span>
        </h1>

        <div class="hero-statement">
          <p class="hero-statement__cn">校园生活，<span>一个入口。</span></p>
          <p class="hero-statement__en">One campus.<br />One clear entrance.</p>
        </div>

        <p class="hero-desc">
          把校园里的分散日常，收进一个清晰的移动入口。这里记录智校通从想法、界面到工程实现的生长过程。
          <span class="hero-desc__note">已接入真实项目演示与界面截图，项目文案与 PPT 持续补充中。</span>
        </p>

        <div class="hero-actions">
          <a class="btn btn--primary" href="#project">
            进入项目
            <span class="btn__icon">
              <svg viewBox="0 0 18 18" aria-hidden="true">
                <path d="M4 9h10M10 5l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4" />
              </svg>
            </span>
          </a>
          <a class="text-link" href="#interface">
            浏览真实界面
            <span aria-hidden="true">↘</span>
          </a>
        </div>

        <dl class="hero-meta">
          <div>
            <dt>项目载体</dt>
            <dd>Android 应用</dd>
          </div>
          <div>
            <dt>展示版本</dt>
            <dd>Framework v1.0</dd>
          </div>
          <div>
            <dt>内容状态</dt>
            <dd><span class="status-dot"></span>持续补充中</dd>
          </div>
        </dl>
      </div>

      <div class="hero-visual" aria-label="智校通真实界面展示">
        <div class="hero-stage">
          <div class="stage-grid" aria-hidden="true"></div>
          <div class="stage-disc" aria-hidden="true"></div>
          <div class="stage-ring stage-ring--one" aria-hidden="true"></div>
          <div class="stage-ring stage-ring--two" aria-hidden="true"></div>

          <span class="stage-cross stage-cross--tl" aria-hidden="true">+</span>
          <span class="stage-cross stage-cross--br" aria-hidden="true">+</span>
          <span class="stage-note stage-note--top">REAL INTERFACE / 真实界面截图</span>
          <span class="stage-note stage-note--side">MOBILE&nbsp;·&nbsp;01</span>

          <div class="phone-float">
            <PhoneMockup
              variant="home"
              :image="homeShot"
              alt="智校通校园首页真实界面截图"
            />
          </div>

          <div class="float-card float-card--status">
            <span class="float-card__label">SHOWCASE STATUS</span>
            <strong>Content<br />Live</strong>
            <span class="float-card__line"></span>
            <small>界面与视频已接入 · 内容持续补充</small>
          </div>

          <div class="float-card float-card--tag">
            <span class="tag-pulse"></span>
            <span>ANDROID<br /><small>MOBILE EXPERIENCE</small></span>
          </div>

          <div class="cover-seal" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="seal-path" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
              </defs>
              <text>
                <textPath href="#seal-path" startOffset="0%">
                  ZHI XIAO TONG · PROJECT SHOWCASE · 2026 ·
                </textPath>
              </text>
            </svg>
            <span>智</span>
          </div>
        </div>
      </div>
    </div>

    <div class="hero-footer">
      <div class="hero-marquee" aria-hidden="true">
        <div class="hero-marquee__track">
          <span v-for="n in 2" :key="n">
            CAMPUS SERVICE <i>✳</i> MOBILE EXPERIENCE <i>✳</i> PRODUCT STORY <i>✳</i>
            ANDROID <i>✳</i> DESIGN &amp; ENGINEERING <i>✳</i>
          </span>
        </div>
      </div>
      <div class="container hero-scroll">
        <a href="#project" class="scroll-cue">
          <span class="scroll-cue__line"><i></i></span>
          SCROLL TO EXPLORE
        </a>
        <span class="hero-scroll__note">一个关于校园、连接与秩序的项目档案</span>
      </div>
    </div>
  </section>
</template>
