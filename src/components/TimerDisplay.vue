<script setup lang="ts">
defineProps<{
  time: string
  label: string
  active?: boolean
}>()
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <div
      class="w-48 h-48 rounded-full border-4 flex items-center justify-center transition-colors"
      :class="active ? 'border-pink-400 bg-pink-50' : 'border-gray-200 bg-white'"
    >
      <span class="text-5xl font-mono font-bold tracking-tight" :class="active ? 'text-pink-600' : 'text-gray-700'">
        {{ time }}
      </span>
    </div>
    <p class="text-sm text-gray-500 font-medium">{{ label }}</p>
  </div>
</template>
