<template>
  <section id="project" class="section section--paper project">
    <div class="project-watermark" aria-hidden="true">01</div>
    <div class="container">
      <header class="section-top">
        <div class="section-kicker">
          <span class="section-num">01</span>
          <span class="section-kicker__line"></span>
          <span>ABOUT THE PROJECT</span>
        </div>
        <p class="section-top__note">
          从一款 Android 应用开始，<br />
          建立一个更清晰的校园入口。
        </p>
      </header>

      <div class="project-layout">
        <div class="project-main" v-reveal>
          <h2 class="display-heading">
            <span>不是更多入口，</span>
            <em>而是更短的路径。</em>
          </h2>

          <div class="project-copy">
            <p class="project-copy__lead">
              智校通是一款面向校园场景的 Android 应用。本页把项目背景、设计过程与真实产品资料，整理成一份完整、可阅读的项目档案。
            </p>
            <p>
              当前已完成展示框架，并接入 6 张真实界面截图与正式演示视频。项目背景文案、完整功能说明与汇报 PPT 仍将在后续阶段补充，所有未完成的占位内容都保持明确标注。
            </p>
          </div>

          <a class="arrow-link" href="#features">
            <span>继续了解项目</span>
            <i>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 3v14M4 11l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.3" />
              </svg>
            </i>
          </a>
        </div>

        <aside class="project-card" v-reveal="120">
          <div class="project-card__top">
            <span>PROJECT CREDENTIALS</span>
            <i>档案卡</i>
          </div>

          <dl class="project-facts">
            <div><dt>项目名称</dt><dd>智校通</dd></div>
            <div><dt>项目类型</dt><dd>校园移动应用</dd></div>
            <div><dt>运行平台</dt><dd>Android</dd></div>
            <div><dt>展示站</dt><dd>Vue 3 + Vite</dd></div>
            <div><dt>当前阶段</dt><dd>基础展示版本</dd></div>
          </dl>

          <div class="project-card__progress">
            <p class="progress-title"><span>内容进度</span><em>CONTENT STATUS</em></p>
            <ul class="progress-list">
              <li class="is-done"><span>展示站框架</span><i>已完成</i></li>
              <li><span>项目文案</span><i>待补充</i></li>
              <li class="is-done"><span>真实界面素材</span><i>已完成</i></li>
              <li class="is-done"><span>演示视频</span><i>已完成</i></li>
              <li><span>正式 PPT</span><i>待制作</i></li>
            </ul>
          </div>

          <div class="project-card__corner" aria-hidden="true">
            <span></span><span></span>
          </div>
        </aside>
      </div>

      <div class="project-notes" v-reveal="80">
        <article>
          <span class="note-index">A</span>
          <h3>起点</h3>
          <p>保留现有 Android 工程，以独立展示站承接项目叙事。工程与展示互不干扰。</p>
        </article>
        <article>
          <span class="note-index">B</span>
          <h3>原则</h3>
          <p>先建立完整、可信的框架，再以真实内容填充。每一处占位都清晰可辨。</p>
        </article>
        <article>
          <span class="note-index">C</span>
          <h3>进行时</h3>
          <p>这不是终版。随着项目资料补齐，这份档案会持续生长与更新。</p>
        </article>
        <span class="asterisk" aria-hidden="true">✳</span>
      </div>
    </div>
  </section>
</template>
