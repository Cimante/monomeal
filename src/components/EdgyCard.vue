<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  type: {
    type: String,
    default: 'default',
    validator: (value: string) => {
      return ['default', 'info', 'success', 'warning', 'danger'].includes(value);
    }
  }
});

const accent = computed(() => {
  if (props.type === 'default') return '';
  return `accent-${props.type}`;
});
</script>

<template>
  <section class="EdgyCard" :class="accent">
    <div class="wrapper">
      <div class="info-icon">
        <span class="mdi mdi-access-point"></span>
      </div>
      <p class="text b-text">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos, dolorem aperiam
        perspiciatis illo ipsa tempora tenetur corporis explicabo iusto fuga necessitatibus nemo
        omnis ipsam eveniet temporibus maxime delectus quibusdam quaerat.
      </p>
    </div>
  </section>
</template>

<style lang="scss">
@import '@/assets/styles/mixins';

.EdgyCard {
  position: relative;
  padding: 0.5rem 0.5rem calc(0.5rem + 0.24vmax) 0.5rem;
  border-radius: var(--p-border-radius-sm);
  background:
    linear-gradient(var(--p-zinc-900) 0) padding-box,
    linear-gradient(var(--p-zinc-800) 0) border-box;
  border: 1px solid transparent;
  overflow: hidden;
  opacity: 0.94;
  color: var(--p-zinc-50);

  &:after {
    --width: 44px;
    --height: 40px;
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    transform: translate(-50%, -50%);
    width: var(--width);
    height: var(--height);
    background: var(--p-zinc-800);
    filter: blur(max(var(--width), var(--height)));
  }

  &[class*='accent-'] {
    --accent: var(--p-zinc-700);

    background:
      linear-gradient(var(--p-zinc-900) 0) padding-box,
      linear-gradient(
          135deg,
          color-mix(in srgb, var(--accent), transparent 60%) 1%,
          var(--p-zinc-800) 15%
        )
        border-box;

    &:after {
      background-color: var(--accent);
    }

    &.accent {
      &-info {
        --accent: var(--p-sky-500);
      }

      &-success {
        --accent: var(--p-green-400);
      }

      &-warning {
        --accent: var(--p-amber-500);
      }

      &-danger {
        --accent: var(--p-red-500);
      }
    }
  }

  .wrapper {
    position: relative;
    z-index: 1;
    display: inline-flex;
    gap: 1rem;

    .info-icon {
      span.mdi {
        @include adaptiveFont(40, 24);
      }
    }

    .text {
      margin-top: 0.48vmax;
    }
  }
}

.gradient-box {
  display: flex;
  align-items: center;

  position: relative;
  box-sizing: border-box;

  $border: 1px;
  background: var(--p-zinc-900);
  background-clip: padding-box; /* !importanté */
  border: solid $border transparent; /* !importanté */
  border-radius: var(--p-border-radius-sm);

  &:before {
    content: '';
    position: absolute;
    top: 1px;
    right: 1px;
    bottom: 1px;
    left: 1px;
    z-index: -1;
    margin: -$border; /* !importanté */
    border-radius: inherit; /* !importanté */
    background: linear-gradient(135deg, var(--p-red-500) 10%, var(--p-zinc-800));
  }
}
</style>
