<template>
  <div class="space-y-4">
    <div>
      <h2 class="section-title">Pekerjaan</h2>
      <p class="text-xs text-slate-500">Pantau penawaran dan progres pekerjaan.</p>
    </div>
    <div class="flex gap-2 overflow-x-auto pb-1"><button v-for="f in filters" :key="f.value" @click="filter = f.value"
        class="shrink-0 rounded-full px-3 py-2 text-xs font-semibold"
        :class="filter === f.value ? 'bg-blue-600 text-white' : 'bg-white text-slate-500'">{{ f.label }}</button></div>
    <div v-if="!filtered.length" class="empty-state">Tidak ada pekerjaan pada kategori ini.</div>
    <button v-for="t in filtered" :key="t.id" @click="$router.push(`/tasks/${t.id}`)"
      class="w-full rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-soft">
      <div class="flex items-start justify-between gap-2">
        <div>
          <p class="text-[10px] text-slate-400">#{{ t.id }} · {{ t.customer_name }}</p>
          <h3 class="mt-1 font-bold">{{ t.title || t.description }}</h3>
        </div>
        <StatusBadge :status="t.status" />
      </div>
      <div class="mt-3 flex items-center justify-between border-t border-slate-100 pt-3"><span
          class="text-xs text-slate-500">{{ formatDate(t.scheduled_at) }} {{ t.expected_completion_at ? '-' : '' }} {{ formatDate(t.expected_completion_at)
          }}</span><b class="text-sm text-brand-700">{{ money(t.agreed_price) }}</b></div>
    </button>
  </div>
</template>
<script setup>
import { computed, onMounted, ref } from 'vue'
import { api, unwrap } from '../../services/api'
import StatusBadge from '../../components/StatusBadge.vue'
const items = ref([]), filter = ref('all'), filters = [{ label: 'Semua', value: 'all' }, { label: 'Menunggu', value: 'PENDING_CUSTOMER' }, { label: 'Disetujui', value: 'ACCEPTED' }, { label: 'Dikerjakan', value: 'IN_PROGRESS' }, { label: 'Konfirmasi', value: 'COMPLETION_REQUESTED' }, { label: 'Selesai', value: 'COMPLETED' }]
const filtered = computed(() => filter.value === 'all' ? items.value : items.value.filter(x => x.status === filter.value))
const money = v => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(v || 0)
const formatDate = _date => {
  if(!_date) return ''
  const date = new Date(_date)
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}
onMounted(async () => { try { items.value = unwrap(await api.tasks()) } catch (e) { } })
</script>