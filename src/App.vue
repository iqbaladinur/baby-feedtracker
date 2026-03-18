<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import BottomNav from '@/components/BottomNav.vue'
import MissedAlert from '@/components/MissedAlert.vue'
import { useSettingsStore } from '@/stores/settings'
import { useSessionStore } from '@/stores/session'
import { useTimerStore } from '@/stores/timer'

const route = useRoute()
const settingsStore = useSettingsStore()
const sessionStore = useSessionStore()
const timerStore = useTimerStore()

const missedTime = ref<number | null>(null)

onMounted(async () => {
  settingsStore.hydrate()
  await sessionStore.loadSessions()

  const { missed, scheduledTime } = timerStore.checkMissedReminder()
  if (missed && scheduledTime) {
    missedTime.value = scheduledTime
  }
})

function dismissMissed() {
  missedTime.value = null
  timerStore.clearMissedReminder()
}

const hideNav = () => route.name === 'session'
</script>

<template>
  <div class="min-h-dvh bg-pink-50 pb-20">
    <MissedAlert
      v-if="missedTime"
      :scheduled-time="missedTime"
      @dismiss="dismissMissed"
    />
    <router-view />
    <BottomNav v-if="!hideNav()" />
  </div>
</template>
