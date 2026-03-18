import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import type { AppSettings } from '@/types'
import { FEEDING_PLANS } from '@/lib/plans'

const STORAGE_KEY = 'feedtracker-settings'

const defaults: AppSettings = {
  reminderIntervalHours: 2,
  notificationsEnabled: false,
  planModeActive: false,
  activePlanId: null,
  lastNotificationTime: null,
}

export const useSettingsStore = defineStore('settings', () => {
  const settings = ref<AppSettings>({ ...defaults })

  const activePlan = computed(() => {
    if (!settings.value.planModeActive || !settings.value.activePlanId) return null
    return FEEDING_PLANS.find(p => p.id === settings.value.activePlanId) ?? null
  })

  const effectiveIntervalHours = computed(() => {
    return activePlan.value?.intervalHours ?? settings.value.reminderIntervalHours
  })

  const effectiveIntervalMs = computed(() => {
    return effectiveIntervalHours.value * 60 * 60 * 1000
  })

  function hydrate() {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        Object.assign(settings.value, JSON.parse(saved))
      } catch {
        // ignore corrupt data
      }
    }
  }

  watch(settings, (val) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
  }, { deep: true })

  function setInterval(hours: number) {
    settings.value.reminderIntervalHours = hours
  }

  function toggleNotifications(enabled: boolean) {
    settings.value.notificationsEnabled = enabled
  }

  function setPlan(planId: string | null) {
    if (planId) {
      settings.value.planModeActive = true
      settings.value.activePlanId = planId
    } else {
      settings.value.planModeActive = false
      settings.value.activePlanId = null
    }
  }

  return {
    settings,
    activePlan,
    effectiveIntervalHours,
    effectiveIntervalMs,
    hydrate,
    setInterval,
    toggleNotifications,
    setPlan,
  }
})
