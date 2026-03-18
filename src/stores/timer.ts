import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { TimerState } from '@/types'

export const useTimerStore = defineStore('timer', () => {
  const state = ref<TimerState>('idle')
  const countdownTargetTime = ref<number | null>(null)
  const feedingStartTime = ref<number | null>(null)
  const remaining = ref(0)
  const elapsed = ref(0)

  let intervalId: number | null = null

  const remainingFormatted = computed(() => formatTime(remaining.value))
  const elapsedFormatted = computed(() => formatTime(elapsed.value))

  function formatTime(totalSeconds: number): string {
    const h = Math.floor(totalSeconds / 3600)
    const m = Math.floor((totalSeconds % 3600) / 60)
    const s = totalSeconds % 60
    const mm = String(m).padStart(2, '0')
    const ss = String(s).padStart(2, '0')
    if (h > 0) return `${h}:${mm}:${ss}`
    return `${mm}:${ss}`
  }

  function tick() {
    if (state.value === 'countdown' && countdownTargetTime.value) {
      const diff = Math.max(0, Math.floor((countdownTargetTime.value - Date.now()) / 1000))
      remaining.value = diff
      if (diff <= 0) {
        state.value = 'idle'
        stopInterval()
      }
    } else if (state.value === 'feeding' && feedingStartTime.value) {
      elapsed.value = Math.floor((Date.now() - feedingStartTime.value) / 1000)
    }
  }

  function startInterval() {
    stopInterval()
    intervalId = setInterval(tick, 1000) as unknown as number
  }

  function stopInterval() {
    if (intervalId !== null) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  function startCountdown(intervalMs: number) {
    countdownTargetTime.value = Date.now() + intervalMs
    remaining.value = Math.floor(intervalMs / 1000)
    state.value = 'countdown'
    localStorage.setItem('nextReminderTime', String(countdownTargetTime.value))
    startInterval()
  }

  function startFeeding() {
    stopInterval()
    feedingStartTime.value = Date.now()
    elapsed.value = 0
    state.value = 'feeding'
    startInterval()
  }

  function stopFeeding(): number {
    stopInterval()
    const duration = elapsed.value
    elapsed.value = 0
    feedingStartTime.value = null
    state.value = 'idle'
    return duration
  }

  function reset() {
    stopInterval()
    state.value = 'idle'
    countdownTargetTime.value = null
    feedingStartTime.value = null
    remaining.value = 0
    elapsed.value = 0
  }

  function checkMissedReminder(): { missed: boolean; scheduledTime: number | null } {
    const stored = localStorage.getItem('nextReminderTime')
    if (!stored) return { missed: false, scheduledTime: null }
    const scheduledTime = Number(stored)
    if (scheduledTime < Date.now() && state.value === 'idle') {
      return { missed: true, scheduledTime }
    }
    return { missed: false, scheduledTime: null }
  }

  function clearMissedReminder() {
    localStorage.removeItem('nextReminderTime')
  }

  return {
    state,
    countdownTargetTime,
    remaining,
    elapsed,
    remainingFormatted,
    elapsedFormatted,
    startCountdown,
    startFeeding,
    stopFeeding,
    reset,
    tick,
    checkMissedReminder,
    clearMissedReminder,
  }
})
