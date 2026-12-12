<template><span class="inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold" :class="styles[status] || 'bg-slate-100 text-slate-600'">{{ labels[status] || status }}</span></template>
<script setup>
defineProps({ status: String })
const labels = { pending_approval:'Menunggu Persetujuan', approved:'Disetujui', rejected:'Ditolak', in_progress:'Sedang Dikerjakan', completion_requested:'Menunggu Konfirmasi', completed:'Selesai', cancelled:'Dibatalkan', active:'Aktif', inactive:'Nonaktif' }
const styles = { pending_approval:'bg-amber-50 text-amber-700', approved:'bg-emerald-50 text-emerald-700', rejected:'bg-rose-50 text-rose-700', in_progress:'bg-blue-50 text-blue-700', completion_requested:'bg-violet-50 text-violet-700', completed:'bg-emerald-50 text-emerald-700', cancelled:'bg-slate-100 text-slate-600', active:'bg-emerald-50 text-emerald-700', inactive:'bg-slate-100 text-slate-500' }
</script>