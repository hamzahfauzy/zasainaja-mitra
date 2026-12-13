<template>
  <div class="space-y-3">
    <div>
      <h2 class="section-title">Notifikasi</h2>
      <p class="text-xs text-slate-500">
        Informasi terbaru aktivitas akun Anda.
      </p>
    </div>
    <router-link
      v-for="n in items"
      :key="n.id"
      :to="reflink[n.reference_type] ? reflink[n.reference_type] + '/' + n.reference_id : '#'"
      class="flex gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft"
    >
        <div class="min-w-0 flex-1">
          <p class="text-sm font-bold">{{ n.title }}</p>
          <p class="mt-1 text-xs text-slate-500">{{ n.message }}</p>
        </div>
      <p class="mt-2 text-[10px] text-slate-400">{{ formatDateTime(n.created_at) }}</p>
    </router-link>
    <p v-if="!items.length" class="empty-state">Belum ada notifikasi.</p>
  </div>
</template>
<script setup>
import { onMounted, ref } from "vue";
import { api, unwrap } from "../../services/api";
const items = ref([]);
const reflink = {
  'conversation': '/chats',
  'task': '/tasks'
}
onMounted(async () => {
  try {
    items.value = unwrap(await api.notifications());
  } catch (e) {}
});

function formatDateTime(_date) {
  const date = new Date(_date)
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}
</script>
