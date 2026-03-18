<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Home, Clock, Settings } from 'lucide-vue-next'

const route = useRoute()

const tabs = [
  { name: 'home', path: '/', label: 'Beranda', icon: Home },
  { name: 'history', path: '/history', label: 'Riwayat', icon: Clock },
  { name: 'settings', path: '/settings', label: 'Pengaturan', icon: Settings },
] as const

function isActive(name: string) {
  return route.name === name
}
</script>

<template>
  <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-pink-100 pb-[env(safe-area-inset-bottom)] z-50">
    <div class="flex justify-around items-center h-16 max-w-lg mx-auto">
      <router-link
        v-for="tab in tabs"
        :key="tab.name"
        :to="tab.path"
        class="flex flex-col items-center justify-center gap-0.5 flex-1 py-2 transition-colors"
        :class="isActive(tab.name) ? 'text-pink-500' : 'text-gray-400'"
      >
        <component :is="tab.icon" :size="22" :stroke-width="2" />
        <span class="text-xs font-medium">{{ tab.label }}</span>
      </router-link>
    </div>
  </nav>
</template>
