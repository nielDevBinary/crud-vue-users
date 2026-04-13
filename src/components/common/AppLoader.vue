<script setup lang="ts">
defineProps<{ text?: string }>()
</script>

<template>
  <div class="loader-container">
    <v-progress-circular
      indeterminate
      color="primary"
      :size="64"
      :width="3"
    />
    <p class="loader-text">{{ text }}</p>
  </div>
</template>

<style scoped>
.loader-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 80px 0;
  opacity: 0.7;
}
.loader-text {
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgb(var(--v-theme-on-surface));
}
</style>
