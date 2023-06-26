<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from "vue";
import { mdiThemeLightDark, mdiWeatherNight, mdiWeatherSunny } from "@mdi/js";
import Icon from "@/components/Icon.vue";
import { getPreferredTheme, getStoredTheme, setStoredTheme, setTheme, useThemeStore } from './index';
import { storeToRefs } from "pinia";

const themeStore = useThemeStore()

const { theme } = storeToRefs<any>(themeStore)

onMounted(() => {
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", () => {
      const storedTheme = getStoredTheme();
      if (storedTheme !== "light" && storedTheme !== "dark") {
        setTheme(getPreferredTheme());
      }
    });
});
</script>
<template>
  <div class="theme-switcher" :class="{ [theme]: true }" @click.prevent.stop="themeStore.changeTheme">
    <div class="theme">
      <template v-if="theme === 'light'">
        <Icon :name="mdiWeatherSunny" />
      </template>
      <template v-if="theme === 'dark'">
        <Icon :name="mdiWeatherNight" />
      </template>
      <template v-if="theme === 'auto'">
        <Icon :name="mdiThemeLightDark" />
      </template>
    </div>
  </div>
</template>
<style scoped lang="scss">
.theme-switcher {
  position: relative;
  cursor: pointer;
  border-radius: 10px;
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 45px;
  height: 30px;
  transition: all 0.25s ease;
  background: #000;

  .theme {
    width: 30px;
    height: 30px;
    color: white;
  }

  &.light {
    justify-content: flex-start;
  }
  &.dark {
    justify-content: flex-end;
  }
  &.auto {
    justify-content: center;
  }
}
</style>
