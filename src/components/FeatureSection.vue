<script setup>
const features = [
  {
    num: '01',
    key: 'info',
    title: '校园信息',
    en: 'CAMPUS INFO',
    desc: '把分散的通知与信息，收进更清晰的阅读秩序。',
    tag: '信息入口',
  },
  {
    num: '02',
    key: 'service',
    title: '服务聚合',
    en: 'SERVICE HUB',
    desc: '让高频校园服务，拥有更短的抵达路径。',
    tag: '服务连接',
  },
  {
    num: '03',
    key: 'notice',
    title: '消息触达',
    en: 'NOTIFICATION',
    desc: '把重要的提醒，放在恰当的时间与位置。',
    tag: '即时提醒',
  },
  {
    num: '04',
    key: 'profile',
    title: '个人中心',
    en: 'PROFILE',
    desc: '让每一个使用者，拥有属于自己的空间。',
    tag: '个人空间',
  },
]
</script>

<template>
  <section id="features" class="section section--ink features">
    <div class="features-bg" aria-hidden="true">
      <span class="features-word">FUNCTION</span>
      <div class="features-glow"></div>
      <div class="features-grid"></div>
    </div>

    <div class="container features-inner">
      <header class="section-top section-top--inverse">
        <div class="section-kicker">
          <span class="section-num">02</span>
          <span class="section-kicker__line"></span>
          <span>FEATURE FRAMEWORK</span>
        </div>
        <p class="section-top__note">
          功能结构占位索引。<br />
          最终内容以真实产品为准。
        </p>
      </header>

      <div class="features-layout">
        <div class="features-intro" v-reveal>
          <p class="overline">PRODUCT DIRECTIONS / 产品方向</p>
          <h2 class="display-heading display-heading--light">
            <span>四个方向，</span>
            <em>让校园更近一步。</em>
          </h2>
          <p class="features-intro__copy">
            从信息、服务到提醒与个人空间，智校通尝试用更克制的方式，组织校园里的高频动作。以下为功能展示的版式框架，真实功能清单将在后续阶段补充。
          </p>

          <div class="placeholder-notice">
            <span class="placeholder-notice__icon">!</span>
            <p>
              <strong>功能占位说明</strong>
              当前卡片用于建立展示结构，不代表最终产品功能。真实功能名称、说明与截图将在资料确认后替换。
            </p>
          </div>
        </div>

        <div class="feature-list" v-reveal="100">
          <article v-for="feature in features" :key="feature.num" class="feature-card">
            <div class="feature-card__head">
              <span class="feature-card__num">{{ feature.num }}</span>
              <span class="feature-card__tag">{{ feature.tag }}</span>
            </div>

            <div class="feature-card__icon" aria-hidden="true">
              <svg v-if="feature.key === 'info'" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="15.5" stroke="currentColor" stroke-width="1.2" />
                <path d="M24 13v11l7 4.5" stroke="currentColor" stroke-width="1.2" />
                <circle cx="24" cy="24" r="2" fill="currentColor" />
              </svg>
              <svg v-else-if="feature.key === 'service'" viewBox="0 0 48 48" fill="none">
                <rect x="10" y="10" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="1.2" />
                <rect x="27" y="10" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="1.2" />
                <rect x="10" y="27" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="1.2" />
                <rect x="27" y="27" width="11" height="11" rx="5.5" stroke="currentColor" stroke-width="1.2" />
                <path d="M32.5 32.5h.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
              </svg>
              <svg v-else-if="feature.key === 'notice'" viewBox="0 0 48 48" fill="none">
                <path d="M13.5 33h21L31 28.5V21a7 7 0 0 0-14 0v7.5L13.5 33Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
                <path d="M21 36.5a3.2 3.2 0 0 0 6 0" stroke="currentColor" stroke-width="1.2" />
                <path d="M24 9v2.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
              </svg>
              <svg v-else viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="18" r="6.5" stroke="currentColor" stroke-width="1.2" />
                <path d="M12.5 37c1.4-6 5.7-9.5 11.5-9.5S34.1 31 35.5 37" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
                <path d="M35 13.5h5M37.5 11v5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
              </svg>
            </div>

            <div class="feature-card__body">
              <span class="feature-card__en">{{ feature.en }}</span>
              <h3>{{ feature.title }}</h3>
              <p>{{ feature.desc }}</p>
            </div>

            <span class="feature-card__arrow" aria-hidden="true">↗</span>
          </article>
        </div>
      </div>

      <div class="feature-strip" v-reveal="150">
        <span><i>04</i> FUNCTION DIRECTIONS</span>
        <span><i>01</i> MOBILE ENTRANCE</span>
        <span><i>∞</i> ROOM TO GROW</span>
        <em>FRAMEWORK ONLY / 待真实功能清单确认</em>
      </div>
    </div>
  </section>
</template>
