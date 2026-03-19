<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { FeedingSession } from '@/types'
import { Heart, Trash2, Pencil } from 'lucide-vue-next'

const props = defineProps<{
  session: FeedingSession
}>()

const emit = defineEmits<{
  delete: [id: string]
  edit: [session: FeedingSession]
}>()

const showConfirm = ref(false)
const editing = ref(false)

const editForm = reactive({
  startHour: '',
  startMinute: '',
  durationMinutes: 0,
  side: null as 'left' | 'right' | 'both' | null,
  notes: '',
})

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
}

function sideLabel(side: string | null): string {
  if (side === 'left') return 'Kiri'
  if (side === 'right') return 'Kanan'
  if (side === 'both') return 'Keduanya'
  return '-'
}

function startEdit() {
  const d = new Date(props.session.startTime)
  editForm.startHour = String(d.getHours()).padStart(2, '0')
  editForm.startMinute = String(d.getMinutes()).padStart(2, '0')
  editForm.durationMinutes = props.session.durationMinutes ?? 0
  editForm.side = props.session.side
  editForm.notes = props.session.notes
  editing.value = true
  showConfirm.value = false
}

function cancelEdit() {
  editing.value = false
}

function saveEdit() {
  const oldDate = new Date(props.session.startTime)
  const newStart = new Date(oldDate)
  newStart.setHours(parseInt(editForm.startHour), parseInt(editForm.startMinute), 0, 0)
  const startTime = newStart.getTime()
  const durationMinutes = Math.max(0, editForm.durationMinutes)
  const endTime = startTime + durationMinutes * 60000

  const updated: FeedingSession = {
    ...props.session,
    startTime,
    endTime,
    durationMinutes,
    side: editForm.side,
    notes: editForm.notes,
  }

  emit('edit', updated)
  editing.value = false
}
</script>

<template>
  <div class="bg-white rounded-xl p-3 shadow-sm">
    <!-- View mode -->
    <div v-if="!editing" class="flex items-center justify-between">
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-400 shrink-0">
          <Heart :size="20" :stroke-width="2" />
        </div>
        <div class="min-w-0">
          <p class="text-sm font-semibold text-gray-800">{{ formatTime(session.startTime) }}</p>
          <p class="text-xs text-gray-500 truncate">
            {{ session.durationMinutes ?? 0 }} menit &middot; {{ sideLabel(session.side) }}
            <span v-if="session.notes" class="text-gray-400"> &middot; {{ session.notes }}</span>
          </p>
        </div>
      </div>
      <div v-if="!showConfirm" class="flex items-center shrink-0">
        <button
          @click="startEdit"
          class="text-gray-300 hover:text-blue-400 active:text-blue-500 transition-colors p-2"
        >
          <Pencil :size="16" :stroke-width="2" />
        </button>
        <button
          @click="showConfirm = true"
          class="text-gray-300 hover:text-red-400 active:text-red-500 transition-colors p-2 -mr-1"
        >
          <Trash2 :size="16" :stroke-width="2" />
        </button>
      </div>
    </div>

    <!-- Delete confirmation -->
    <div v-if="showConfirm && !editing" class="flex items-center justify-end gap-2 mt-2 pt-2 border-t border-gray-100">
      <span class="text-xs text-gray-400 mr-auto">Hapus sesi ini?</span>
      <button
        @click="showConfirm = false"
        class="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-500 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        Batal
      </button>
      <button
        @click="$emit('delete', session.id)"
        class="px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-red-400 hover:bg-red-500 transition-colors"
      >
        Hapus
      </button>
    </div>

    <!-- Edit mode -->
    <div v-if="editing" class="space-y-3">
      <div class="flex items-center gap-3 mb-1">
        <div class="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-400 shrink-0">
          <Pencil :size="20" :stroke-width="2" />
        </div>
        <p class="text-sm font-semibold text-gray-800">Edit Sesi</p>
      </div>

      <!-- Start time -->
      <div>
        <label class="text-xs text-gray-500 block mb-1">Waktu Mulai</label>
        <div class="flex items-center gap-1">
          <input
            v-model="editForm.startHour"
            type="number"
            min="0"
            max="23"
            class="w-14 px-2 py-1.5 border border-gray-200 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <span class="text-gray-400 font-bold">:</span>
          <input
            v-model="editForm.startMinute"
            type="number"
            min="0"
            max="59"
            class="w-14 px-2 py-1.5 border border-gray-200 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>
      </div>

      <!-- Duration -->
      <div>
        <label class="text-xs text-gray-500 block mb-1">Durasi (menit)</label>
        <input
          v-model.number="editForm.durationMinutes"
          type="number"
          min="0"
          class="w-24 px-2 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
      </div>

      <!-- Side -->
      <div>
        <label class="text-xs text-gray-500 block mb-1">Sisi</label>
        <div class="flex gap-2">
          <button
            v-for="option in ([
              { value: 'left', label: 'Kiri' },
              { value: 'right', label: 'Kanan' },
              { value: 'both', label: 'Keduanya' },
            ] as const)"
            :key="option.value"
            @click="editForm.side = option.value"
            :class="[
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
              editForm.side === option.value
                ? 'bg-pink-400 text-white'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            ]"
          >
            {{ option.label }}
          </button>
        </div>
      </div>

      <!-- Notes -->
      <div>
        <label class="text-xs text-gray-500 block mb-1">Catatan</label>
        <input
          v-model="editForm.notes"
          type="text"
          placeholder="Tambah catatan..."
          class="w-full px-2 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
      </div>

      <!-- Actions -->
      <div class="flex justify-end gap-2 pt-1">
        <button
          @click="cancelEdit"
          class="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-500 bg-gray-50 hover:bg-gray-100 transition-colors"
        >
          Batal
        </button>
        <button
          @click="saveEdit"
          class="px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 transition-colors"
        >
          Simpan
        </button>
      </div>
    </div>
  </div>
</template>
