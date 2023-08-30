<script setup lang="ts">
import { api } from "@/lib/api";
import { isDark } from "@/modules/theme";
import { ref } from "vue";

type NumberItem = {
  name: string;
  count: number;
};

const numbers = ref<null | Array<NumberItem>>(null);

const fetchNumbers = () => {
  api()
    .get("/statistic")
    .then(({ data }: any) => {
      numbers.value = JSON.parse(data.numbers) as Array<NumberItem>;
    });
};

fetchNumbers();
</script>
<template>
  <div :class="{ dashboard: true, dark: isDark() }">
    <div v-if="numbers" class="numbers">
      <template v-for="item in numbers" :key="item.name">
        <div class="item">
          <div class="name">{{ item.name }}</div>
          <div class="count">{{ item.count }}</div>
        </div>
      </template>
    </div>
  </div>
</template>
<style scoped lang="scss">
@import "@scss/bootstrap";
@import "@scss/mixins/font-size";

.dashboard {
  position: relative;

  .numbers {
    position: relative;
    display: flex;
    flex-direction: row;
    gap: 20px;

    .item {
      position: relative;
      display: flex;
      flex-direction: row;
      gap: 15px;
      min-width: 20%;
      padding: 10px 20px;
      background: rgba($black, 0.16);
      border: 1px solid $black;
      user-select: none;
      border-radius: 20px;
      align-items: center;
      .name {
        @include font-size(1.5);
        text-transform: uppercase;
      }
      .count {
        @include font-size(4);
        margin-left: auto;
        -webkit-text-stroke: 2px $black;
        color: transparent;
        font-weight: bold;
      }
    }
  }

  &.dark {
    .numbers {
      .item {
        background: rgba($white, 0.16);
        border: 1px solid $white;
        .count {
          -webkit-text-stroke: 2px $white;
        }
      }
    }
  }
}
</style>
