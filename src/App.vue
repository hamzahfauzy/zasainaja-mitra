<template><RouterView /></template>
<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'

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
    window.addEventListener(
        'app-notification-navigation',
        handleNotificationClick
    )
})

onBeforeUnmount(() => {
    window.removeEventListener(
        'app-notification-navigation',
        handleNotificationClick
    )
})
</script>