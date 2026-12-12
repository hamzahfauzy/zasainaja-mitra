<template><span class="inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold"
        :class="styles[status] || 'bg-slate-100 text-slate-600'">{{ labels[status] || status }}</span></template>
<script setup>
defineProps({ status: String })
const labels = { pending_approval: 'Menunggu Persetujuan', ACCEPTED: 'Disetujui', REJECTED: 'Ditolak', IN_PROGRESS: 'Sedang Dikerjakan', PENDING_CUSTOMER: 'Menunggu Konfirmasi', COMPLETED: 'Selesai', CANCELLED: 'Dibatalkan', ACTIVE: 'Aktif', INACTIVE: 'Nonaktif' }
const styles = { pending_approval: 'bg-amber-50 text-amber-700', ACCEPTED: 'bg-emerald-50 text-emerald-700', REJECTED: 'bg-rose-50 text-rose-700', IN_PROGRESS: 'bg-blue-50 text-blue-700', PENDING_CUSTOMER: 'bg-violet-50 text-violet-700', COMPLETED: 'bg-emerald-50 text-emerald-700', CANCELLED: 'bg-slate-100 text-slate-600', ACTIVE: 'bg-emerald-50 text-emerald-700', INACTIVE: 'bg-slate-100 text-slate-500' }
</script>