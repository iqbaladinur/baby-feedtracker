import { ref, computed, toRaw } from 'vue'
import { defineStore } from 'pinia'
import type { FeedingSession, DailyStats } from '@/types'
import * as db from '@/lib/db'

export const useSessionStore = defineStore('session', () => {
  const sessions = ref<FeedingSession[]>([])
  const activeSession = ref<FeedingSession | null>(null)

  const todaySessions = computed(() => {
    const today = new Date().toDateString()
    return sessions.value.filter(s => new Date(s.startTime).toDateString() === today)
  })

  const todayStats = computed<DailyStats>(() => {
    const completed = todaySessions.value.filter(s => s.durationMinutes != null)
    const totalMinutes = completed.reduce((sum, s) => sum + (s.durationMinutes ?? 0), 0)
    return {
      date: new Date().toISOString().slice(0, 10),
      totalSessions: completed.length,
      totalMinutes,
      averageDuration: completed.length > 0 ? Math.round(totalMinutes / completed.length) : 0,
    }
  })

  const lastSession = computed(() => {
    const completed = sessions.value.filter(s => s.endTime != null)
    return completed.length > 0 ? completed[completed.length - 1] : null
  })

  const lastSide = computed(() => lastSession.value?.side ?? null)

  async function loadSessions() {
    sessions.value = await db.getAllSessions()
  }

  function startSession(side: 'left' | 'right' | 'both' | null = null, planId: string | null = null) {
    activeSession.value = {
      id: crypto.randomUUID(),
      startTime: Date.now(),
      endTime: null,
      durationMinutes: null,
      side,
      notes: '',
      planId,
    }
  }

  async function endSession(notes: string = '') {
    if (!activeSession.value) return
    const now = Date.now()
    activeSession.value.endTime = now
    activeSession.value.durationMinutes = Math.round((now - activeSession.value.startTime) / 60000)
    activeSession.value.notes = notes
    await db.addSession(toRaw(activeSession.value))
    sessions.value.push(activeSession.value)
    activeSession.value = null
  }

  function updateActiveSide(side: 'left' | 'right' | 'both') {
    if (activeSession.value) {
      activeSession.value.side = side
    }
  }

  async function updateSession(updated: FeedingSession) {
    await db.addSession(toRaw(updated))
    const index = sessions.value.findIndex(s => s.id === updated.id)
    if (index !== -1) {
      sessions.value[index] = updated
    }
  }

  async function removeSession(id: string) {
    await db.deleteSession(id)
    sessions.value = sessions.value.filter(s => s.id !== id)
  }

  function cancelSession() {
    activeSession.value = null
  }

  async function clearAll() {
    await db.clearAllSessions()
    sessions.value = []
  }

  function exportData(): string {
    return JSON.stringify(sessions.value, null, 2)
  }

  return {
    sessions,
    activeSession,
    todaySessions,
    todayStats,
    lastSession,
    lastSide,
    loadSessions,
    startSession,
    endSession,
    updateActiveSide,
    updateSession,
    removeSession,
    cancelSession,
    clearAll,
    exportData,
  }
})
