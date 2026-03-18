import type { FeedingPlan } from '@/types'

export const FEEDING_PLANS: FeedingPlan[] = [
  {
    id: 'normal',
    name: 'Bayi Normal',
    description: 'Menyusui standar setiap 2-3 jam',
    intervalHours: 2.5,
    minSessionMinutes: 10,
    dailyTargetSessions: 8,
    icon: 'baby',
  },
  {
    id: 'low-weight',
    name: 'BB Kurang / BBLR',
    description: 'Frekuensi lebih sering setiap 1.5-2 jam',
    intervalHours: 1.5,
    minSessionMinutes: 15,
    dailyTargetSessions: 12,
    icon: 'heart-pulse',
  },
  {
    id: 'growth-spurt',
    name: 'Percepatan Tumbuh',
    description: 'Sesuai permintaan, kira-kira setiap 1-2 jam',
    intervalHours: 1.5,
    minSessionMinutes: 10,
    dailyTargetSessions: 10,
    icon: 'trending-up',
  },
  {
    id: 'older-baby',
    name: 'Bayi 3-6 Bulan',
    description: 'Setiap 3-4 jam dengan durasi lebih lama',
    intervalHours: 3,
    minSessionMinutes: 15,
    dailyTargetSessions: 6,
    icon: 'milk',
  },
]
