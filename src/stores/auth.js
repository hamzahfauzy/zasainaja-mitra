import { reactive, computed } from 'vue'
import { api, DEMO_MODE } from '../services/api'

const state = reactive({
  token: localStorage.getItem('za_partner_token') || '',
  user: JSON.parse(localStorage.getItem('za_partner_user') || 'null')
})
export function useAuth() {
  const isLoggedIn = computed(() => !!state.token)
  async function login(phone, password) {
    const result = await api.login({ phone, password, app: 'partner' })
    const payload = result.data || result
    const status = payload.partner?.approval_status || payload.user?.approval_status || 'approved'
    if (status !== 'approved') throw new Error(status === 'pending' ? 'Pendaftaran Anda masih menunggu persetujuan admin.' : 'Akun mitra belum dapat digunakan.')
    state.token = payload.access_token || payload.token || 'demo-token'
    state.user = payload.user || { name: 'Mitra ZasainAja', phone }
    localStorage.setItem('za_partner_token', state.token)
    localStorage.setItem('za_partner_user', JSON.stringify(state.user))
    return payload
  }
  function logout() {
    state.token = ''
    state.user = null
    localStorage.removeItem('za_partner_token')
    localStorage.removeItem('za_partner_user')
  }
  return { state, isLoggedIn, login, logout, demoMode: DEMO_MODE }
}