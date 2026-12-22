import { reactive } from "vue"

const state = reactive({
    notifications: 0,
    chats: 0
})
export const badge = {
    state,
    setNotif(n){
        state.notifications = n
    },
    setChat(n){
        state.chats = n
    }
}