<template>
  <div class="safe-top flex min-h-screen items-center justify-center bg-white px-6 py-10">
    <div class="w-full max-w-sm">
      <div class="mb-10 text-center">
        <img src="../../assets/icon.png" alt="zasainaja.id logo" class="mx-auto mb-4 grid h-16 w-16 place-items-center">
        <h1 class="text-2xl font-extrabold tracking-tight text-slate-900">ZasainAja<span class="text-blue-600">.</span>id</h1>
        <p class="mt-1 text-sm text-slate-500">Partner · Kelola layanan dan pekerjaan Anda</p>
      </div>
      <form class="space-y-4" @submit.prevent="submit">
        <div><label class="label">Nomor HP</label><input v-model="phone" class="field" type="tel" autocomplete="username" placeholder="Contoh: 081234567890" required/></div>
        <div><label class="label">Password</label><input v-model="password" class="field" type="password" autocomplete="current-password" placeholder="Masukkan password" required/></div>
        <p v-if="error" class="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{{ error }}</p>
        <button class="btn-primary w-full" :disabled="loading">{{ loading ? 'Memproses...' : 'Login' }}</button>
      </form>
      <p class="mt-6 text-center text-xs leading-5 text-slate-400">Akses hanya tersedia untuk mitra yang pendaftarannya telah disetujui admin.</p>
      <div v-if="demoMode" class="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs text-blue-700"><b>Mode demo:</b> isi nomor HP dan password apa saja untuk masuk.</div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../../stores/auth'
import { api } from '../../services/api'
const phone = ref(''), password = ref(''), error = ref(''), loading = ref(false)
const router = useRouter(), auth = useAuth(), demoMode = auth.demoMode
async function submit() {
  error.value = ''; loading.value = true
  try { 
    const token = window.NativeApp?.getFcmToken?.() || ''
    await auth.login(phone.value, password.value); 
    // await api.updateFcmToken({token, app_type: 'partner'})
    router.replace('/') }
  catch (e) { error.value = e.response?.data?.message || e.message || 'Login gagal.' }
  finally { loading.value = false }
}
</script>