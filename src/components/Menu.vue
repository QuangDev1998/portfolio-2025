<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import gsap from "gsap";
import { t } from "../i18n/utils/translate";
import { lenis } from "../composables/useScroll";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Social from "./Social.vue";
import LangSwitch from "./LangSwitch.vue";
import SoundsToggle from "./SoundsToggle.vue";
import { isFeatureEnabled } from "../utils/features";
import { cameraMenuOffset } from "../three/core/camera";
import { sizes } from "../utils/sizes";
import { menuOpen as isOpen } from "../composables/useMenu";

type SectionLink = "about" | "projects" | "contact";

const activeLink = ref<SectionLink | null>(null);
const sections: SectionLink[] = ["about", "projects", "contact"];

const panScene = (open: boolean) => {
  const active = open && sizes.isLandscape;
  gsap.to(cameraMenuOffset, {
    ry: active ? 1.5708 : 0,
    x: active ? 2 : 0,
    z: active ? 2.5 : 0,
    duration: 0.8,
    ease: "power2.inOut",
  });
};

const open = () => {
  isOpen.value = true;
  lenis.value?.stop();
  panScene(true);
};

const close = () => {
  isOpen.value = false;
  lenis.value?.start();
  panScene(false);
};

const handleLinkClick = (target: "home" | SectionLink) => {
  close();
  if (!lenis.value) return;
  if (target === "home") {
    lenis.value.scrollTo(0);
  } else {
    lenis.value.scrollTo(`#${target}`);
  }
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape" && isOpen.value) close();
};

onMounted(() => {
  sections.forEach((section) => {
    ScrollTrigger.create({
      trigger: `#${section}`,
      start: section === "about" ? "top 22.5%" : "top center",
      end: "bottom center",
      onEnter: () => (activeLink.value = section),
      onEnterBack: () => (activeLink.value = section),
      onLeave: () => (activeLink.value = null),
      onLeaveBack: () => (activeLink.value = null),
    });
  });

  ScrollTrigger.refresh();

  window.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
  lenis.value?.start();
  gsap.killTweensOf(cameraMenuOffset);
  cameraMenuOffset.x = 0;
  cameraMenuOffset.z = 0;
  cameraMenuOffset.ry = 0;
});
</script>

<template>
  <div class="menu-bar" :class="{ 'menu-bar-hidden': isOpen }">
    <LangSwitch />
    <SoundsToggle :isDarkTheme="false" v-if="isFeatureEnabled('sounds')" />
    <button
      class="menu-toggle"
      :aria-label="t('go-to')"
      aria-haspopup="true"
      :aria-expanded="isOpen"
      @click="open"
      data-cursor="circle-white"
      data-sound="click"
      data-hoversound="hover"
    >
      <span class="menu-toggle-bar"></span>
      <span class="menu-toggle-bar"></span>
      <span class="menu-toggle-bar"></span>
    </button>
  </div>

  <Transition name="menu">
    <div v-if="isOpen" class="menu-overlay" @click.self="close">
      <aside class="menu-panel">
        <button
          class="menu-close"
          :aria-label="t('back-to-home')"
          @click="close"
          data-cursor="circle-white"
          data-sound="click"
          data-hoversound="hover"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M6 6 L18 18 M18 6 L6 18"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              fill="none"
            />
          </svg>
        </button>

        <nav class="menu-nav">
          <button
            class="menu-nav-link"
            :class="{ 'menu-nav-link-active': activeLink === null }"
            @click="handleLinkClick('home')"
            data-cursor="circle-white"
            data-hoversound="hover"
          >
            <span class="menu-nav-dot"></span>{{ t("home") }}
          </button>
          <button
            v-for="section in sections"
            :key="section"
            class="menu-nav-link"
            :class="{ 'menu-nav-link-active': activeLink === section }"
            @click="handleLinkClick(section)"
            data-cursor="circle-white"
            data-hoversound="hover"
          >
            <span class="menu-nav-dot"></span>{{ t(section) }}
          </button>
        </nav>

        <div class="menu-footer">
          <Social variant="theme" />
        </div>
      </aside>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.menu-bar {
  position: fixed;
  top: calc(var(--height-header) / 2);
  right: var(--space-outer);
  transform: translateY(-50%);
  z-index: 95;
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  pointer-events: auto;
  transition: opacity 0.2s ease-in-out;

  &-hidden {
    opacity: 0;
    pointer-events: none;
  }
}

.menu-toggle {
  width: 44px;
  height: 44px;
  border: none;
  border-radius: var(--radius-md);
  background-color: var(--color-orange-400);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  pointer-events: auto;

  &-bar {
    display: block;
    width: 20px;
    height: 2.5px;
    border-radius: 2px;
    background-color: var(--color-white-400);
  }
}

.menu-overlay {
  position: fixed;
  inset: 0;
  z-index: 96;
  background-color: transparent;
  display: flex;
  justify-content: flex-end;
}

.menu-panel {
  position: relative;
  width: min(320px, 80vw);
  height: 100%;
  background-color: rgba(245, 239, 230, 0.85);
  backdrop-filter: blur(6px);
  border-left: 1px solid rgba(45, 42, 36, 0.1);
  color: var(--color-text-400);
  padding: var(--space-outer);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-xl);
}

.menu-close {
  position: absolute;
  top: calc(var(--height-header) / 2);
  right: var(--space-outer);
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border: none;
  border-radius: var(--radius-md);
  background-color: var(--color-orange-400);
  color: var(--color-white-400);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.menu-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);

  &-link {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    border: none;
    background: none;
    cursor: pointer;
    padding: 0;
    font-weight: 700;
    font-size: var(--font-size-title-xs);
    color: var(--color-text-400);
    text-align: left;
    transition: opacity 0.15s ease-in-out;

    &:hover {
      opacity: 0.7;
    }

    &-active {
      color: var(--color-orange-400);
    }
  }

  &-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: var(--color-orange-400);
    opacity: 0;
    transition: opacity 0.15s ease-in-out;

    .menu-nav-link-active & {
      opacity: 1;
    }
  }
}

.menu-footer {
  position: absolute;
  bottom: var(--space-outer);
  left: var(--space-outer);
  right: var(--space-outer);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.3s ease-in-out;

  .menu-panel {
    transition: transform 0.4s cubic-bezier(0.7, 0, 0.2, 1);
  }
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;

  .menu-panel {
    transform: translateX(100%);
  }
}
</style>
