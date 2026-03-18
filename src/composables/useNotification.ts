import { ref } from 'vue'

const permissionGranted = ref(typeof Notification !== 'undefined' && Notification.permission === 'granted')

export function useNotification() {
  async function requestPermission(): Promise<boolean> {
    if (!('Notification' in window)) return false
    if (Notification.permission === 'granted') {
      permissionGranted.value = true
      return true
    }
    if (Notification.permission === 'denied') return false
    const result = await Notification.requestPermission()
    permissionGranted.value = result === 'granted'
    return permissionGranted.value
  }

  function notify(title: string, body: string) {
    if (!permissionGranted.value) return
    new Notification(title, {
      body,
      icon: '/icon-192x192.png',
      tag: 'feeding-reminder',
    } as NotificationOptions)
  }

  return { permissionGranted, requestPermission, notify }
}
