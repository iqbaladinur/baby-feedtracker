export interface FeedingSession {
  id: string
  startTime: number
  endTime: number | null
  durationMinutes: number | null
  side: 'left' | 'right' | 'both' | null
  notes: string
  planId: string | null
}

export interface AppSettings {
  reminderIntervalHours: number
  notificationsEnabled: boolean
  planModeActive: boolean
  activePlanId: string | null
  lastNotificationTime: number | null
}

export interface FeedingPlan {
  id: string
  name: string
  description: string
  intervalHours: number
  minSessionMinutes: number
  dailyTargetSessions: number
  icon: string
}

export interface DailyStats {
  date: string
  totalSessions: number
  totalMinutes: number
  averageDuration: number
}

export type TimerState = 'idle' | 'countdown' | 'feeding'
