<script setup lang="ts">
import { computed } from 'vue'
import SessionCard from '@/components/SessionCard.vue'
import { useSessionStore } from '@/stores/session'
import { useTimerStore } from '@/stores/timer'
import type { FeedingSession } from '@/types'
import { ClipboardList } from 'lucide-vue-next'

const sessionStore = useSessionStore()
const timerStore = useTimerStore()

interface DateGroup {
  label: string
  date: string
  sessions: FeedingSession[]
  totalMinutes: number
}

const groupedSessions = computed<DateGroup[]>(() => {
  const completed = sessionStore.sessions.filter(s => s.endTime != null)
  const groups = new Map<string, FeedingSession[]>()

  // Reverse to show newest first
  for (let i = completed.length - 1; i >= 0; i--) {
    const s = completed[i]
    const dateKey = new Date(s.startTime).toDateString()
    if (!groups.has(dateKey)) groups.set(dateKey, [])
    groups.get(dateKey)!.push(s)
  }

  const today = new Date().toDateString()
  const yesterday = new Date(Date.now() - 86400000).toDateString()

  const result: DateGroup[] = []
  for (const [dateKey, sessions] of groups) {
    let label = dateKey
    if (dateKey === today) label = 'Hari Ini'
    else if (dateKey === yesterday) label = 'Kemarin'
    else label = new Date(dateKey).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })

    const totalMinutes = sessions.reduce((sum, s) => sum + (s.durationMinutes ?? 0), 0)
    result.push({ label, date: dateKey, sessions, totalMinutes })
  }

  return result
})

async function deleteSession(id: string) {
  await sessionStore.removeSession(id)
  if (!sessionStore.lastSession) {
    timerStore.reset()
    timerStore.clearMissedReminder()
  }
}

async function editSession(updated: FeedingSession) {
  await sessionStore.updateSession(updated)
}
</script>

<template>
  <div class="px-4 pt-6 pb-4 max-w-lg mx-auto">
    <h1 class="text-xl font-bold text-gray-800 mb-4">Riwayat</h1>

    <div v-if="groupedSessions.length === 0" class="text-center py-16">
      <ClipboardList :size="40" :stroke-width="1.5" class="text-gray-300 mx-auto mb-3" />
      <p class="text-gray-400">Belum ada sesi tercatat</p>
    </div>

    <div v-for="group in groupedSessions" :key="group.date" class="mb-6">
      <div class="flex justify-between items-baseline mb-2">
        <h2 class="text-sm font-semibold text-gray-600">{{ group.label }}</h2>
        <span class="text-xs text-gray-400">{{ group.sessions.length }} sesi &middot; {{ group.totalMinutes }} menit</span>
      </div>
      <div class="space-y-2">
        <SessionCard
          v-for="session in group.sessions"
          :key="session.id"
          :session="session"
          @delete="deleteSession"
          @edit="editSession"
        />
      </div>
    </div>
  </div>
</template>
