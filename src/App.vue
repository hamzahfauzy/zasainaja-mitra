<template><RouterView /></template>
<script setup>
import { onMounted, onBeforeUnmount, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { badge } from './stores/badge'
import { useConversationSse } from './composable/useConversationSse'
import { useAuth } from './stores/auth'

const router = useRouter()

const handleNotificationClick = (event) => {
    const data = event.detail

    if (!data?.type) return

    switch (data.type) {
        case 'CHAT':
            router.push('/chats/' + data.reference_id)
            break

        case 'TASK':
            router.push('/tasks/' + data.reference_id)
            break

        case 'REVIEW':
            router.push('/reviews')
            break
    }
}

onMounted(() => {
    start()
    window.addEventListener(
        'app-notification-navigation',
        handleNotificationClick
    )
})

onUnmounted(() => {
    stop()
})

onBeforeUnmount(() => {
    window.removeEventListener(
        'app-notification-navigation',
        handleNotificationClick
    )
})
const auth = useAuth()
const sseUrl = import.meta.env.VITE_SSE_URL
const {
  connected,
  connecting,
  lastEventId,
  err,
  start,
  stop,
} = useConversationSse({
  url: sseUrl,

  // Sesuaikan dengan tempat penyimpanan token aplikasimu
  getToken: () => auth.state.token,

  // Gunakan cursor global hasil sinkronisasi pesan awal
  after: 0,

  onEvent(event) {
    if (event.event === 'badge.chat') {
        badge.setChat(event.data.count)
    }

    if (event.event === 'badge.notification') {
        badge.setNotif(event.data.count)
    }
  },
});

</script>