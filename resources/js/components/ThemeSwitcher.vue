<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from "vue";
import {
  getPreferredTheme,
  getStoredTheme,
  setStoredTheme,
  setTheme,
} from "@/lib/theme";
import Icon from "./Icon.vue";
import { mdiThemeLightDark, mdiWeatherNight, mdiWeatherSunny } from "@mdi/js";

const THEME_LIGHT = 0;
const THEME_DARK = 1;
const THEME_AUTO = 2;

const themes = ["light", "dark", "auto"];

const themeInc = ref<number>(
  getPreferredTheme() === "dark"
    ? THEME_DARK
    : getPreferredTheme() === "light"
    ? THEME_LIGHT
    : THEME_AUTO
);

const changeTheme = () => {
  themeInc.value++;
  nextTick(() => {
    setStoredTheme(theme.value);
    setTheme(theme.value);
  });
};

const theme = computed(() => {
  return themes[themeInc.value % 3];
});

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
  <div class="theme-switcher" :class="{ [theme]: true }" @click="changeTheme">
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
