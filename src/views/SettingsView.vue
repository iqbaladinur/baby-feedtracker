<script setup lang="ts">
import { ref } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import { useSessionStore } from '@/stores/session'
import { useTimerStore } from '@/stores/timer'
import { useNotification } from '@/composables/useNotification'
import { FEEDING_PLANS } from '@/lib/plans'
import { Baby, HeartPulse, TrendingUp, Milk, Check } from 'lucide-vue-next'

const iconMap: Record<string, typeof Baby> = {
  baby: Baby,
  'heart-pulse': HeartPulse,
  'trending-up': TrendingUp,
  milk: Milk,
}

const settingsStore = useSettingsStore()
const sessionStore = useSessionStore()
const timerStore = useTimerStore()
const { permissionGranted, requestPermission } = useNotification()

const showClearConfirm = ref(false)

const intervalOptions = [1, 1.5, 2, 2.5, 3, 4]

async function toggleNotifications() {
  if (!settingsStore.settings.notificationsEnabled) {
    const granted = await requestPermission()
    if (granted) {
      settingsStore.toggleNotifications(true)
    }
  } else {
    settingsStore.toggleNotifications(false)
  }
}

function selectPlan(planId: string) {
  if (settingsStore.settings.activePlanId === planId) {
    settingsStore.setPlan(null)
  } else {
    settingsStore.setPlan(planId)
  }
}

function exportData() {
  const data = sessionStore.exportData()
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `feedtracker-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

async function clearData() {
  await sessionStore.clearAll()
  timerStore.reset()
  timerStore.clearMissedReminder()
  showClearConfirm.value = false
}
</script>

<template>
  <div class="px-4 pt-6 pb-4 max-w-lg mx-auto space-y-6">
    <h1 class="text-xl font-bold text-gray-800">Pengaturan</h1>

    <!-- Reminder Interval -->
    <div class="bg-white rounded-2xl p-4 shadow-sm">
      <p class="text-sm font-semibold text-gray-700 mb-3">Interval Pengingat</p>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="opt in intervalOptions"
          :key="opt"
          @click="settingsStore.setInterval(opt)"
          class="px-4 py-2 rounded-xl text-sm font-medium transition-all"
          :class="settingsStore.settings.reminderIntervalHours === opt && !settingsStore.settings.planModeActive
            ? 'bg-pink-500 text-white shadow-md shadow-pink-200'
            : 'bg-gray-50 text-gray-600 border border-gray-200'"
        >
          {{ opt }} jam
        </button>
      </div>
      <p v-if="settingsStore.settings.planModeActive" class="text-xs text-pink-400 mt-2">
        Interval diatur oleh plan mode
      </p>
    </div>

    <!-- Notifications -->
    <div class="bg-white rounded-2xl p-4 shadow-sm">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm font-semibold text-gray-700">Notifikasi</p>
          <p class="text-xs text-gray-400">Pengingat saat waktunya menyusui</p>
        </div>
        <button
          @click="toggleNotifications"
          class="w-12 h-7 rounded-full transition-colors flex items-center px-0.5"
          :class="settingsStore.settings.notificationsEnabled ? 'bg-pink-500' : 'bg-gray-200'"
        >
          <div
            class="w-6 h-6 rounded-full bg-white shadow transition-transform"
            :class="settingsStore.settings.notificationsEnabled ? 'translate-x-5' : 'translate-x-0'"
          />
        </button>
      </div>
      <p v-if="!permissionGranted && settingsStore.settings.notificationsEnabled" class="text-xs text-amber-500 mt-2">
        Izin notifikasi belum diberikan oleh browser
      </p>
    </div>

    <!-- Plan Mode -->
    <div class="bg-white rounded-2xl p-4 shadow-sm">
      <p class="text-sm font-semibold text-gray-700 mb-3">Plan Mode</p>
      <p class="text-xs text-gray-400 mb-3">Pilih rencana menyusui sesuai kebutuhan bayi</p>
      <div class="space-y-2">
        <button
          v-for="plan in FEEDING_PLANS"
          :key="plan.id"
          @click="selectPlan(plan.id)"
          class="w-full text-left p-3 rounded-xl transition-all border"
          :class="settingsStore.settings.activePlanId === plan.id
            ? 'bg-pink-50 border-pink-300'
            : 'bg-gray-50 border-gray-100 hover:border-gray-200'"
        >
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-400 shrink-0">
              <component :is="iconMap[plan.icon]" :size="20" :stroke-width="2" />
            </div>
            <div class="flex-1">
              <p class="text-sm font-medium text-gray-800">{{ plan.name }}</p>
              <p class="text-xs text-gray-500">{{ plan.description }}</p>
              <p class="text-xs text-pink-400 mt-0.5">
                Setiap {{ plan.intervalHours }} jam &middot; Target {{ plan.dailyTargetSessions }} sesi/hari
              </p>
            </div>
            <div v-if="settingsStore.settings.activePlanId === plan.id" class="text-pink-500 shrink-0">
              <Check :size="20" :stroke-width="2.5" />
            </div>
          </div>
        </button>
      </div>
    </div>

    <!-- Data -->
    <div class="bg-white rounded-2xl p-4 shadow-sm space-y-3">
      <p class="text-sm font-semibold text-gray-700">Data</p>
      <button
        @click="exportData"
        class="w-full py-2.5 rounded-xl text-sm font-medium bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100 transition-colors"
      >
        Ekspor Data (JSON)
      </button>
      <button
        v-if="!showClearConfirm"
        @click="showClearConfirm = true"
        class="w-full py-2.5 rounded-xl text-sm font-medium text-red-400 border border-red-100 hover:bg-red-50 transition-colors"
      >
        Hapus Semua Data
      </button>
      <div v-else class="flex gap-2">
        <button
          @click="clearData"
          class="flex-1 py-2.5 rounded-xl text-sm font-medium bg-red-500 text-white hover:bg-red-600 transition-colors"
        >
          Ya, Hapus
        </button>
        <button
          @click="showClearConfirm = false"
          class="flex-1 py-2.5 rounded-xl text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
        >
          Batal
        </button>
      </div>
    </div>
  </div>
</template>
