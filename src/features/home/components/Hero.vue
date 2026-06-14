<script setup>
import Button from "../../../components/Button.vue";
import { preloaderVisible } from "../../../composables/usePreloader";
import { t } from "../../../i18n/utils/translate";
import { social } from "../../../content/social";
import { menuOpen } from "../../../composables/useMenu";
</script>

<template>
  <div class="hero">
    <div class="hero-content grid">
      <div class="hero-content-inner" id="hero-content-inner">
        <div class="hero-content-copys" :class="{ 'hero-content-copys-shrink': menuOpen }">
          <h1 class="hero-title" v-html="t('hero-greeting')"></h1>
          <p class="hero-subtitle">{{ t("hero-subtitle") }}</p>
          <Button
            class="hero-button"
            renderAs="a"
            variant="accent"
            size="lg"
            :aria-label="t('get-in-touch')"
            :href="social.find((item) => item.name === 'mail')?.url ?? ''"
            external
            v-if="!preloaderVisible"
            data-cursor="circle-white"
            data-hoversound="hover"
            >{{ t("get-in-touch") }}</Button
          >
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.hero {
  max-height: calc(var(--lvh) * 100);
  height: calc(var(--lvh) * 100);
  width: 100%;
  display: flex;
  position: relative;
  overflow: hidden;

  &-content {
    align-items: center;
    justify-content: center;
    height: 46%;

    @include mixins.landscape {
      height: 100%;

      @include mixins.mq("md") {
        padding-bottom: 30%;
      }

      @include mixins.mq("lg") {
        padding-bottom: 5%;
      }
    }

    &-inner {
      transform-origin: center center;
      grid-column: 1 / 13;
      gap: var(--space-xxl);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: fit-content;
      max-width: calc(100% - var(--space-outer) * 2);
      position: relative;
      left: 50%;
      transform: translateX(-50%);

      @include mixins.landscape {
        left: 0;
        transform: translateX(0);
        grid-column: 2 / 13;
        width: fit-content;
        max-width: none;
      }
    }

    &-copys {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
      transform-origin: left center;
      transition: transform 0.6s cubic-bezier(0.7, 0, 0.2, 1);

      @include mixins.mq("md") {
        gap: var(--space-md);
      }

      &-shrink {
        @include mixins.landscape {
          transform: translateY(6vh) scale(0.5);
        }
      }
    }

    &-button {
      width: fit-content;
    }
  }

  &-title {
    font-weight: 900;
    letter-spacing: 0.02em;
    // Portrait / phones: scale fluidly with viewport, capped at the desktop size
    font-size: clamp(1.75rem, 8.5vw, var(--font-size-title-lg));

    @include mixins.landscape {
      font-size: var(--font-size-title-lg);
    }

    @include mixins.landscape-large {
      @include mixins.mq("sm") {
        font-size: var(--font-size-title-xl);
      }

      @include mixins.mq("xl") {
        font-size: var(--font-size-title-xxl);
      }
    }
  }

  &-subtitle {
    color: var(--color-text-300);
    font-weight: 500;
    font-size: var(--font-size-md);
    max-width: 32ch;

    @include mixins.mq("lg") {
      font-size: var(--font-size-lg);
    }
  }

  &-button {
    width: fit-content;
    margin-top: var(--space-sm);

    @include mixins.mq("md") {
      margin-top: var(--space-md);
    }
  }
}
</style>
