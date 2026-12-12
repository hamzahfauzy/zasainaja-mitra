<template>
  <div class="space-y-3"><div><h2 class="section-title">Notifikasi</h2><p class="text-xs text-slate-500">Informasi terbaru aktivitas akun Anda.</p></div><article v-for="n in items" :key="n.id" class="flex gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft"><div class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600"><Bell :size="19"/></div><div class="min-w-0 flex-1"><p class="text-sm font-bold">{{n.title}}</p><p class="mt-1 text-xs text-slate-500">{{n.body}}</p><p class="mt-2 text-[10px] text-slate-400">{{n.time}}</p></div><span v-if="!n.read" class="mt-1 h-2 w-2 rounded-full bg-blue-600"/></article><p v-if="!items.length" class="empty-state">Belum ada notifikasi.</p></div>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import { Bell } from 'lucide-vue-next'
import { api, unwrap } from '../../services/api'
const items=ref([])
onMounted(async()=>{try{items.value=unwrap(await api.notifications())}catch(e){}})
</script>