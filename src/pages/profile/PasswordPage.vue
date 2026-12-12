<template>
  <form class="space-y-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft" @submit.prevent="save"><div><label class="label">Password Saat Ini</label><input v-model="form.current_password" class="field" type="password" required/></div><div><label class="label">Password Baru</label><input v-model="form.password" class="field" type="password" minlength="8" required/></div><div><label class="label">Konfirmasi Password Baru</label><input v-model="form.password_confirmation" class="field" type="password" required/></div><p v-if="error" class="text-sm text-rose-600">{{error}}</p><p v-if="success" class="text-sm text-emerald-600">{{success}}</p><button class="btn-primary" :disabled="saving">{{saving?'Menyimpan...':'Ubah Password'}}</button></form>
</template>
<script setup>
import { ref } from 'vue'
import { api } from '../../services/api'
const form=ref({current_password:'',password:'',password_confirmation:''}),error=ref(''),success=ref(''),saving=ref(false)
async function save(){error.value='';success.value='';if(form.value.password!==form.value.password_confirmation){error.value='Konfirmasi password tidak sama.';return}saving.value=true;try{await api.updatePassword(form.value);success.value='Password berhasil diperbarui.';form.value={current_password:'',password:'',password_confirmation:''}}catch(e){error.value=e.response?.data?.message||e.message}finally{saving.value=false}}
</script>