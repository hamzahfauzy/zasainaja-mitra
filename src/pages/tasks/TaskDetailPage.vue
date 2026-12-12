<template>
  <div v-if="task" class="space-y-4">
    <section
      class="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft"
    >
      <div class="flex items-start justify-between">
        <div>
          <p class="text-xs text-slate-400">Nomor pekerjaan #{{ task.id }}</p>
          <h2 class="mt-1 text-lg font-bold">
            {{ task.title || task.description }}
          </h2>
        </div>
        <StatusBadge :status="task.status" />
      </div>
      <div class="mt-4 grid grid-cols-2 gap-3">
        <div>
          <p class="label">Pelanggan</p>
          <p class="text-sm font-semibold">{{ task.customer_name }}</p>
        </div>
        <div>
          <p class="label">Biaya</p>
          <p class="text-sm font-bold text-blue-700">{{ money(task.agreed_price) }}</p>
        </div>
        <div>
          <p class="label">Tanggal mulai</p>
          <p class="text-sm">{{ task.scheduled_at }}</p>
        </div>
        <div>
          <p class="label">Estimasi selesai</p>
          <p class="text-sm">{{ task.expected_completion_at }}</p>
        </div>
      </div>
      <div class="mt-4 border-t border-slate-100 pt-3">
        <p class="label">Deskripsi pekerjaan</p>
        <p class="text-sm leading-6 text-slate-600">{{ task.description }}</p>
      </div>
    </section>
    <section
      class="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft"
    >
      <h3 class="font-bold">Tindakan</h3>
      <p class="mt-1 text-xs text-slate-500">
        Aksi tersedia mengikuti status pekerjaan.
      </p>
      <button
        v-if="task.status === 'approved'"
        @click="action('start')"
        class="btn-primary mt-4"
      >
        Mulai Pekerjaan
      </button>
      <button
        v-else-if="task.status === 'in_progress'"
        @click="action('complete')"
        class="btn-primary mt-4"
      >
        Ajukan Penyelesaian
      </button>
      <p
        v-else-if="task.status === 'pending_approval'"
        class="mt-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-700"
      >
        Penawaran sedang menunggu persetujuan pelanggan. Pekerjaan belum boleh
        dimulai.
      </p>
      <p
        v-else-if="task.status === 'completion_requested'"
        class="mt-3 rounded-xl bg-violet-50 p-3 text-xs text-violet-700"
      >
        Pengajuan penyelesaian telah dikirim. Menunggu konfirmasi pelanggan.
      </p>
      <p v-else class="mt-3 text-xs text-slate-500">
        Tidak ada tindakan yang tersedia untuk status ini.
      </p>
    </section>
  </div>
  <div v-else class="empty-state">Memuat detail pekerjaan...</div>
</template>
<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { api, unwrap } from "../../services/api";
import StatusBadge from "../../components/StatusBadge.vue";
const route = useRoute(),
  task = ref(null);
const money = (v) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(v || 0);
async function load() {
  try {
    const response = unwrap(await api.task(route.params.id));
    task.value = response.task
  } catch (e) {}
}
async function action(type) {
  const msg =
    type === "start"
      ? "Mulai pekerjaan ini?"
      : "Ajukan pekerjaan sebagai selesai?";
  if (confirm(msg)) {
    if (type === "start") await api.startTask(task.value.id);
    else await api.requestCompletion(task.value.id);
    await load();
  }
}
onMounted(load);
</script>
