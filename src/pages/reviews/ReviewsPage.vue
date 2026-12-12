<template>
  <div class="space-y-4"><div><h2 class="section-title">Ulasan Pelanggan</h2><p class="text-xs text-slate-500">Penilaian dari pelanggan atas pekerjaan Anda.</p></div>
    <div class="rounded-2xl bg-gradient-to-r from-amber-500 to-orange-400 p-5 text-white"><div class="flex items-center gap-3"><Star :size="30" fill="currentColor"/><div><p class="text-3xl font-extrabold">{{average}}</p><p class="text-xs text-amber-50">Rata-rata dari {{items.length}} ulasan</p></div></div></div>
    <article v-for="r in items" :key="r.id" class="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft"><div class="flex justify-between"><div><p class="text-sm font-bold">{{r.customer_name}}</p><p class="text-[11px] text-slate-400">{{r.task_title}} · {{r.created_at}}</p></div><div class="flex items-center gap-1 text-amber-500"><Star v-for="n in 5" :key="n" :size="13" :fill="n<=r.rating?'currentColor':'none'"/></div></div><p class="mt-3 text-sm leading-6 text-slate-600">{{r.comment}}</p></article>
    <p v-if="!items.length" class="empty-state">Belum ada ulasan.</p>
  </div>
</template>
<script setup>
import { computed, onMounted, ref } from 'vue'
import { Star } from 'lucide-vue-next'
import { api, unwrap } from '../../services/api'
const items=ref([]),average=computed(()=>items.value.length?(items.value.reduce((a,b)=>a+Number(b.rating||0),0)/items.value.length).toFixed(1):'0.0')
onMounted(async()=>{try{items.value=unwrap(await api.reviews())}catch(e){}})
</script>