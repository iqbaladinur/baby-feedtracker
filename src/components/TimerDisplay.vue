<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  time: string
  label: string
  active?: boolean
}>()

const hasHours = computed(() => (props.time.match(/:/g) || []).length > 1)
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <div class="relative w-[clamp(10rem,50vw,14rem)] aspect-square">
      <!-- Background ring -->
      <svg class="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle
          cx="60" cy="60" r="54"
          fill="none"
          stroke-width="4"
          :stroke="active ? '#fbcfe8' : '#e5e7eb'"
        />
        <!-- Animated pulse ring when active -->
        <circle
          v-if="active"
          cx="60" cy="60" r="54"
          fill="none"
          stroke-width="4"
          stroke="#f472b6"
          stroke-linecap="round"
          stroke-dasharray="84 255"
          class="animate-spin-slow"
        />
      </svg>

      <!-- Inner fill -->
      <div
        class="absolute inset-2 rounded-full transition-colors duration-300"
        :class="active ? 'bg-pink-50/80' : 'bg-gray-50/60'"
      />

      <!-- Time text -->
      <div class="absolute inset-0 flex flex-col items-center justify-center">
        <span
          class="font-mono font-bold tracking-tight leading-none"
          :class="[
            active ? 'text-pink-600' : 'text-gray-700',
            hasHours ? 'text-[clamp(1.5rem,10vw,2.5rem)]' : 'text-[clamp(2rem,12vw,3rem)]'
          ]"
        >
          {{ time }}
        </span>
      </div>
    </div>
    <p class="text-sm text-gray-500 font-medium">{{ label }}</p>
  </div>
</template>

<style scoped>
.animate-spin-slow {
  animation: spin 8s linear infinite;
  transform-origin: center;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
