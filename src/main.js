import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'
import { api } from './services/api.js'

createApp(App).use(router).mount('#app')

window.addEventListener('native-fcm-token', (event) => {
    const token = event.detail?.token

    if (!token) return

    try {
        api.updateFcmToken({token, app_type: 'customer'})
        console.log('FCM token diperbarui')
        
    } catch (error) {
        console.error('Update FCM token gagal')
    }
})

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

function checkPendingNotification() {
    const bridge = window.NativeApp

    if (!bridge) return

    const raw = bridge.getPendingNotification()

    if (!raw) return

    try {
        const data = JSON.parse(raw)

        handleNotificationClick(data)

        bridge.clearPendingNotification()
    } catch (error) {
        console.error('Notification error:', error)
    }
}

// Tunggu Vue Router siap
router.isReady().then(() => {
    console.log('Vue Router sudah siap')

    checkPendingNotification()
})


window.addEventListener('native-fcm-token', (event) => {
    const token = event.detail?.token

    if (!token) return
    
    try {
        api.updateFcmToken({token, app_type: 'customer'})
        console.log('FCM token diperbarui')
        
    } catch (error) {
        console.error('Update FCM token gagal')
    }
})

window.addEventListener('native-notification-click', (event) => {
    const notification = event.detail

    console.log('Notifikasi diklik:', notification)

    window.dispatchEvent(
        new CustomEvent('app-notification-navigation', {
            detail: notification
        })
    )
})