<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="section-title">Portofolio</h2>
        <p class="text-xs text-slate-500">Tampilkan hasil pekerjaan terbaik.</p>
      </div>
      <button @click="open = true" class="btn-primary !w-auto px-3">
        <Plus :size="17" /> Tambah
      </button>
    </div>
    <div v-if="!items.length" class="empty-state">Belum ada portofolio.</div>
    <article
      v-for="p in items"
      :key="p.id"
      class="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft"
    >
      <div class="flex gap-3">
        <div
          class="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-500"
        >
          <ImageIcon :size="24" />
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-[11px] text-blue-600">{{ p.service_name }}</p>
          <h3 class="font-bold">{{ p.title }}</h3>
          <p class="mt-1 line-clamp-2 text-xs text-slate-500">
            {{ p.description }}
          </p>
        </div>
      </div>
      <div class="mt-3 flex justify-end border-t border-slate-100 pt-3">
        <button @click="detail = p" class="action-link">
          <Eye :size="15" /> Detail</button
        ><button @click="remove(p)" class="action-link text-rose-600">
          <Trash2 :size="15" /> Hapus
        </button>
      </div>
    </article>
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 sm:items-center sm:p-4"
      @click.self="open = false"
    >
      <form
        class="w-full max-w-lg space-y-3 rounded-t-3xl bg-white p-5 pb-8 sm:rounded-3xl"
        @submit.prevent="save"
      >
        <div class="flex justify-between">
          <h3 class="text-lg font-bold">Tambah Portofolio</h3>
          <button type="button" @click="open = false"><X /></button>
        </div>
        <div>
          <label class="label">Judul Portofolio</label
          ><input
            v-model="form.title"
            class="field"
            required
            placeholder="Nama proyek"
          />
        </div>
        <div>
          <label class="label">Jasa/Layanan</label
          ><select v-model="form.service_id" class="field" required>
            <option value="">Pilih layanan</option>
            <option v-for="s in services" :key="s.id" :value="s.id">
              {{ s.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="label">Deskripsi</label
          ><textarea
            v-model="form.description"
            class="field min-h-24"
            placeholder="Ceritakan hasil pekerjaan..."
          />
        </div>
        <div>
          <label class="label">Gambar (bisa lebih dari satu)</label
          ><input
            type="file"
            accept="image/*"
            multiple
            class="field !py-2"
            @change="pickFiles"
          />
          <p class="mt-1 text-[11px] text-slate-400">
            Integrasi multipart perlu disesuaikan dengan kontrak backend.
          </p>
        </div>
        <p v-if="error" class="text-sm text-rose-600">{{ error }}</p>
        <button class="btn-primary" :disabled="saving">
          {{ saving ? "Menyimpan..." : "Simpan Portofolio" }}
        </button>
      </form>
    </div>
    <div
      v-if="detail"
      class="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 sm:items-center sm:p-4"
      @click.self="detail = null"
    >
      <div class="w-full max-w-lg rounded-t-3xl bg-white p-5 sm:rounded-3xl">
        <div class="flex justify-between">
          <h3 class="font-bold">{{ detail.title }}</h3>
          <button @click="detail = null"><X /></button>
        </div>
        <p class="mt-3 text-sm text-slate-600">{{ detail.description }}</p>
        <p class="mt-3 text-xs text-blue-600">{{ detail.service_name }}</p>
      </div>
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref } from "vue";
import { Plus, Image as ImageIcon, Eye, Trash2, X } from "lucide-vue-next";
import { api, unwrap, DEMO_MODE } from "../../services/api";
const items = ref([]),
  services = ref([]),
  open = ref(false),
  detail = ref(null),
  saving = ref(false),
  error = ref(""),
  files = ref([]);
const form = ref({ title: "", service_id: "", description: "" });
async function load() {
  try {
    items.value = unwrap(await api.portfolios());
    services.value = unwrap(await api.services());
  } catch (e) {
    error.value = e.message;
  }
}
function pickFiles(e) {
  files.value = Array.from(e.target.files || []);
}
async function save() {
  saving.value = true;
  error.value = "";
  try {
    let payload = form.value;
    if (!DEMO_MODE) {
      payload = new FormData();
      Object.entries(form.value).forEach(([k, v]) => payload.append(k, v));
      files.value.forEach((f) => payload.append("images[]", f));
    } else if (files.value.length) {
      payload = { ...form.value, image_count: files.value.length };
    }
    await api.createPortfolio(payload);
    open.value = false;
    form.value = { title: "", service_id: "", description: "" };
    files.value = [];
    await load();
  } catch (e) {
    error.value = e.response?.data?.message || e.message;
  } finally {
    saving.value = false;
  }
}
async function remove(p) {
  if (confirm(`Hapus portofolio "${p.title}"?`)) {
    await api.deletePortfolio(p.id);
    await load();
  }
}
onMounted(load);
</script>
