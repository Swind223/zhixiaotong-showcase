<template>
  <section id="deck" class="section section--stone deck">
    <div class="container">
      <header class="section-top">
        <div class="section-kicker">
          <span class="section-num">06</span>
          <span class="section-kicker__line"></span>
          <span>PRESENTATION DECK</span>
        </div>
        <p class="section-top__note">
          正式 PPT 尚未制作。<br />
          此处为汇报资料预留。
        </p>
      </header>

      <div class="deck-layout">
        <div class="deck-copy" v-reveal>
          <p class="overline">DOCUMENT / 汇报资料</p>
          <h2 class="display-heading">
            <span>项目汇报，</span>
            <em>等待完整叙事。</em>
          </h2>
          <p class="deck-copy__text">
            当项目背景、功能与真实界面资料齐备之后，这里将接入完整的项目汇报演示文稿。当前不生成、不虚构任何 PPT 页面。
          </p>

          <dl class="deck-facts">
            <div><dt>文件状态</dt><dd>未生成</dd></div>
            <div><dt>内容页数</dt><dd>—</dd></div>
            <div><dt>最后更新</dt><dd>—</dd></div>
          </dl>

          <div class="deck-actions">
            <button class="btn btn--disabled" type="button" disabled>
              PPT 预览即将开放
              <span class="btn__icon">•••</span>
            </button>
            <span class="deck-actions__note">待资料齐全后制作</span>
          </div>
        </div>

        <div class="deck-stage" v-reveal="120">
          <span class="deck-stage__cross deck-stage__cross--tl" aria-hidden="true">+</span>
          <span class="deck-stage__cross deck-stage__cross--br" aria-hidden="true">+</span>

          <div class="slide slide--back" aria-hidden="true">
            <span class="slide__brand">ZXT / DECK</span>
            <span class="slide__line"></span>
            <span class="slide__line short"></span>
          </div>

          <div class="slide slide--main">
            <div class="slide__top">
              <span>PROJECT PRESENTATION</span>
              <span>2026</span>
            </div>
            <div class="slide__body">
              <span class="slide__index">— 00 —</span>
              <h3>智校通</h3>
              <p>从校园入口，到完整叙事。</p>
              <div class="slide__meta">
                <span>项目汇报封面</span>
                <span class="slide__status">占位页</span>
              </div>
            </div>
            <div class="slide__bottom">
              <span>ZHI XIAO TONG</span>
              <span>DECK PLACEHOLDER / 未生成</span>
            </div>
            <span class="slide__orb" aria-hidden="true"></span>
          </div>

          <div class="slide slide--front" aria-hidden="true">
            <span class="slide__mini-top">CONTENT / 00</span>
            <span class="slide__mini-title"></span>
            <span class="slide__mini-title short"></span>
            <span class="slide__mini-grid">
              <i></i><i></i><i></i>
            </span>
          </div>

          <span class="deck-stage__caption">DECK PREVIEW / 仅为封页版式示意</span>
        </div>
      </div>

      <div class="deck-strip" v-reveal>
        <p>
          <span>WHAT'S NEXT</span>
          后续将补充项目背景、设计过程、核心功能、技术实现与复盘总结等汇报页面。
        </p>
        <span class="deck-strip__tag">DECK / PENDING</span>
      </div>
    </div>
  </section>
</template>
