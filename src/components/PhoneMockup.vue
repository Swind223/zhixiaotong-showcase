<script setup>
defineProps({
  variant: { type: String, default: 'home' },
  compact: { type: Boolean, default: false },
  image: { type: String, default: '' },
  alt: { type: String, default: '智校通应用界面截图' },
})
</script>

<template>
  <div
    class="phone"
    :class="[`phone--${variant}`, { 'phone--compact': compact, 'phone--screenshot': image }]"
  >
    <div class="phone__frame">
      <span class="phone__button phone__button--left" aria-hidden="true"></span>
      <span class="phone__button phone__button--right" aria-hidden="true"></span>
      <div class="phone__screen">
        <img
          v-if="image"
          class="phone__screenshot"
          :src="image"
          :alt="alt"
          width="720"
          height="1600"
          decoding="async"
        />
        <template v-else>
        <div class="phone__status" aria-hidden="true">
          <span>9:41</span>
          <span class="phone__status-icons">
            <i class="signal"></i>
            <i class="wifi"></i>
            <i class="battery"></i>
          </span>
        </div>
        <div class="phone__island" aria-hidden="true"></div>

        <div v-if="variant === 'home'" class="mock mock-home" aria-hidden="true">
          <div class="mock-appbar">
            <span class="mock-logo">ZXT</span>
            <span class="mock-appbar__pill"></span>
          </div>
          <div class="mock-hero">
            <span class="mock-overline">CAMPUS / TODAY</span>
            <span class="mock-hero__title"></span>
            <span class="mock-hero__title short"></span>
            <span class="mock-hero__line"></span>
            <span class="mock-hero__action"></span>
            <span class="mock-hero__orb"></span>
            <span class="mock-hero__ring"></span>
          </div>
          <div class="mock-quick">
            <span v-for="n in 3" :key="n" class="mock-quick__item">
              <i></i>
              <b></b>
            </span>
          </div>
          <div class="mock-heading">
            <span></span>
            <em></em>
          </div>
          <div class="mock-list">
            <span v-for="n in 2" :key="n" class="mock-list__row">
              <i></i>
              <b></b>
              <em></em>
            </span>
          </div>
          <div class="mock-tabbar">
            <span v-for="n in 4" :key="n" :class="{ active: n === 1 }"></span>
          </div>
        </div>

        <div v-else-if="variant === 'services'" class="mock mock-services" aria-hidden="true">
          <div class="mock-appbar">
            <span class="mock-appbar__title"></span>
            <span class="mock-appbar__dot"></span>
          </div>
          <div class="mock-search"></div>
          <div class="mock-banner">
            <span class="mock-banner__eyebrow"></span>
            <span class="mock-banner__line"></span>
            <span class="mock-banner__line short"></span>
            <i></i>
          </div>
          <div class="mock-heading">
            <span></span>
            <em></em>
          </div>
          <div class="mock-grid">
            <span v-for="n in 6" :key="n" class="mock-grid__item">
              <i :class="`tint-${n}`"></i>
              <b></b>
            </span>
          </div>
          <div class="mock-tabbar">
            <span v-for="n in 4" :key="n" :class="{ active: n === 2 }"></span>
          </div>
        </div>

        <div v-else-if="variant === 'profile'" class="mock mock-profile" aria-hidden="true">
          <div class="mock-profile__top">
            <span class="mock-profile__avatar"></span>
            <span class="mock-profile__meta">
              <b></b>
              <i></i>
            </span>
            <span class="mock-profile__gear"></span>
          </div>
          <div class="mock-profile__stats">
            <span v-for="n in 3" :key="n"><b></b><i></i></span>
          </div>
          <div class="mock-profile__card">
            <span class="mock-profile__card-chip"></span>
            <span class="mock-profile__card-line"></span>
            <span class="mock-profile__card-line short"></span>
          </div>
          <div class="mock-rows">
            <span v-for="n in 4" :key="n">
              <i></i>
              <b></b>
              <em></em>
            </span>
          </div>
          <div class="mock-tabbar">
            <span v-for="n in 4" :key="n" :class="{ active: n === 4 }"></span>
          </div>
        </div>

        <div v-else class="mock mock-notice" aria-hidden="true">
          <div class="mock-appbar">
            <span class="mock-appbar__title"></span>
            <span class="mock-appbar__dot"></span>
          </div>
          <div class="mock-tabs">
            <span class="active"></span>
            <span></span>
            <span></span>
          </div>
          <div class="mock-notice__hero">
            <span class="mock-notice__icon"></span>
            <span class="mock-notice__line"></span>
            <span class="mock-notice__line short"></span>
          </div>
          <div class="mock-notice__list">
            <span v-for="n in 4" :key="n" class="mock-notice__item">
              <i></i>
              <span class="mock-notice__copy">
                <b></b>
                <em></em>
              </span>
              <small></small>
            </span>
          </div>
          <div class="mock-tabbar">
            <span v-for="n in 4" :key="n" :class="{ active: n === 3 }"></span>
          </div>
        </div>
        </template>
      </div>
      <span class="phone__glare" aria-hidden="true"></span>
    </div>
  </div>
</template>
