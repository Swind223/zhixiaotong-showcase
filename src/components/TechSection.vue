<template>
  <section id="tech" class="section section--ink tech">
    <div class="tech-bg" aria-hidden="true">
      <span class="tech-word">ANDROID</span>
      <div class="tech-grid"></div>
      <div class="tech-glow"></div>
    </div>

    <div class="container">
      <header class="section-top section-top--inverse">
        <div class="section-kicker">
          <span class="section-num">05</span>
          <span class="section-kicker__line"></span>
          <span>TECHNOLOGY</span>
        </div>
        <p class="section-top__note">
          应用端 · 服务端 · 展示端<br />
          三页技术档案。
        </p>
      </header>

      <div class="tech-layout">
        <div class="tech-visual" v-reveal>
          <div class="tech-panel">
            <div class="tech-panel__top">
              <span class="tech-dots"><i></i><i></i><i></i></span>
              <span>showcase.config.js</span>
              <span class="tech-panel__state">LIVE</span>
            </div>
            <div class="tech-code" aria-label="展示站技术配置示意">
              <p><span class="code-key">const</span> <span class="code-name">showcase</span> = {</p>
              <p class="indent"><span class="code-key">framework</span>: <span class="code-str">'Vue 3'</span>,</p>
              <p class="indent"><span class="code-key">builder</span>: <span class="code-str">'Vite'</span>,</p>
              <p class="indent"><span class="code-key">deploy</span>: <span class="code-str">'GitHub Pages'</span>,</p>
              <p class="indent"><span class="code-key">status</span>: <span class="code-str">'content-live'</span>,</p>
              <p class="indent"><span class="code-key">content</span>: <span class="code-str">'growing'</span></p>
              <p>}</p>
            </div>
            <div class="tech-panel__bottom">
              <span><i></i> RESPONSIVE</span>
              <span><i></i> COMPONENT BASED</span>
              <span><i></i> AUTO DEPLOY</span>
            </div>
          </div>

          <div class="tech-badge">
            <span class="tech-badge__ring"></span>
            <div>
              <strong>Android</strong>
              <small>APPLICATION<br />ENGINEERING</small>
            </div>
            <span class="tech-badge__cross">+</span>
          </div>

          <p class="tech-visual__note">
            <span>FIG. 05</span>
            展示站技术栈示意 / 非应用架构图
          </p>
        </div>

        <div class="tech-copy" v-reveal="100">
          <p class="overline">ENGINEERING / 工程实现</p>
          <h2 class="display-heading display-heading--light">
            <span>清晰的工程，</span>
            <em>支撑克制的体验。</em>
          </h2>
          <p class="tech-copy__lead">
            应用端、服务端与展示端彼此独立。现有 Android 工程保持完整，展示站以更轻的方式承载项目叙事，并通过自动化流程完成公开交付。
          </p>

          <div class="tech-stack">
            <article>
              <span class="tech-stack__num">01</span>
              <div>
                <span class="tech-stack__en">APPLICATION</span>
                <h3>uni-app + Vue 3</h3>
                <p>经典 uni-app 运行于 Android 容器，领域逻辑与视图通过仓库层解耦。</p>
              </div>
              <span class="tech-stack__state is-ready">已实现</span>
            </article>
            <article>
              <span class="tech-stack__num">02</span>
              <div>
                <span class="tech-stack__en">SHOWCASE</span>
                <h3>Vue 3 + Vite</h3>
                <p>单页展示结构，组件化布局，适配桌面与移动端。</p>
              </div>
              <span class="tech-stack__state is-ready">已实现</span>
            </article>
            <article>
              <span class="tech-stack__num">03</span>
              <div>
                <span class="tech-stack__en">DELIVERY</span>
                <h3>GitHub Pages</h3>
                <p>通过 GitHub Actions 自动构建并发布正式展示站。</p>
              </div>
              <span class="tech-stack__state is-ready">已配置</span>
            </article>
          </div>

          <div class="tech-disclaimer">
            <span>NOTE</span>
            <p>技术档案依据项目工程与验收文档整理；密钥、证书与运行环境配置不在本站公开。</p>
          </div>
        </div>
      </div>

      <div class="tech-footer" v-reveal>
        <span>BUILT TO BE UPDATED</span>
        <span class="tech-footer__line"></span>
        <a class="tech-footer__next" href="#tech-dossier">
          阅读技术档案 / 03 PAGES
          <i aria-hidden="true">↓</i>
        </a>
      </div>
    </div>
  </section>
</template>
