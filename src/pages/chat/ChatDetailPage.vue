<template>
  <div class="flex h-screen flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft">

    <header class="flex items-center gap-3 border-b bg-white px-4 py-3 fixed inset-x-0 top-0 z-40">
      <button @click="router.back()" class="flex-shrink-0">
        <ArrowLeft :size="20" />
      </button>

      <div
        class="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">
        {{ conversation?.customer_name?.slice(0, 2) || "CP" }}
      </div>

      <div class="min-w-0 flex-1">
        <div class="truncate text-sm font-bold">
          {{ conversation?.customer_name || "Percakapan" }}
        </div>
        <div class="text-[10px] text-accent-600">
          Chat pelanggan
        </div>
      </div>

      <button @click="offer = true"
        class="ml-auto flex flex-shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-blue-50 px-3 py-2.5 text-xs font-bold text-blue-700">
        <FilePlus2 :size="16" />
        <span>Buat Pekerjaan</span>
      </button>
    </header>

    <div ref="list" class="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3" style="margin-top: 61px;">
      <div v-for="m in messages" :key="m.id" class="flex"
        :class="m.sender === 'me' || m.sender_id == conversation?.partner_id ? 'justify-end' : 'justify-start'">
        <div class="max-w-[82%] rounded-2xl px-3 py-2 text-sm" :class="m.sender === 'me' || m.sender_id == conversation?.partner_id
          ? 'rounded-br-sm bg-blue-600 text-white'
          : 'rounded-bl-sm bg-white text-slate-700 shadow-sm'
          ">
          <div v-if="m.message_type == 'TASK'">

            <div class="p-2 rounded-xl"
              :class="m.sender === 'me' || m.sender_id == conversation?.partner_id ? 'bg-blue-700' : 'bg-slate-200'">
              <p class="font-bold">{{ m.message.title }}</p>
              <div class="flex font-bold justify-between gap-1 flex-1">
                <p class="text-[10px]">{{ formatDateTime(m.message.scheduled_at) }}</p>
                <p>-</p>
                <p class="text-[10px]">{{ formatDateTime(m.message.expected_completion_at) }}</p>
              </div>
              <p class="text-[12px] line-clamp-2">{{ m.message.description }}</p>
              <div class="flex font-bold justify-between gap-1 flex-1 items-center mt-2">
                <span class="font-bold px-3 py-1 rounded-xl text-xs"
                  :class="m.sender === 'me' || m.sender_id == conversation?.partner_id ? 'bg-blue-500 text-white' : 'bg-white text-slate-700'">{{
                    money(m.message.agreed_price) }}</span>
                <button @click="() => router.push('/tasks/' + m.message.task_id)"
                  class="font-bold px-3 py-1 rounded-xl text-xs"
                  :class="m.sender === 'me' || m.sender_id == conversation?.partner_id ? 'bg-white text-slate-700' : 'bg-blue-500 text-white'">Lihat
                  Detail</button>
              </div>

            </div>
            <p class="mt-1 text-right text-[9px]" :class="'text-slate-400'">
              {{ formatDateTime(m.created_at) }}
            </p>

          </div>
          <div v-else>
            <img class="max-h-60 rounded-xl object-cover" :src="m.image_url || m.image" alt=""
              v-if="m.image_url || m.image">
            <p>{{ m.message.text }}</p>
            <p class="mt-1 text-right text-[9px]"
              :class="m.sender === 'me' || m.sender_id == conversation?.partner_id ? 'text-blue-100' : 'text-slate-400'">
              {{ formatDateTime(m.created_at) }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <div class="border-t bg-white p-3" v-if="imageName">
      <div class="text-[11px] text-brand-700">
        Lampiran: {{ imageName }}
      </div>
    </div>
    <form class="flex items-center gap-2 border-t border-slate-100 p-3" @submit.prevent="send">
      <label class="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl bg-slate-100 text-slate-600">
        <Paperclip :size="18" /><input type="file" accept="image/*" class="hidden" @change="pick" />
      </label>
      <input v-model="message" class="field !rounded-full" placeholder="Tulis pesan..." required /><button
        class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-600 text-white">
        <Send :size="18" />
      </button>
    </form>
  </div>
  <div v-if="offer"
    class="fixed inset-0 z-50 flex items-end justify-center overflow-hidden bg-slate-950/40 sm:items-center sm:p-4"
    @click.self="offer = false">
    <form class="w-full max-w-lg max-h-[90dvh] overflow-y-auto overscroll-contain space-y-3 bg-white p-5 pb-8"
      @submit.prevent="createOffer">
      <div class="flex justify-between gap-3">
        <h3 class="text-lg font-bold">Penawaran Pekerjaan</h3>
        <div class="flex gap-3">
          <button class="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm" :disabled="saving">
            {{ saving ? "Mengirim..." : "Kirim" }}
          </button>
          <button type="button" @click="offer = false">
            <X />
          </button>
        </div>
      </div>
      <div>
        <label class="label">Jasa/Layanan</label><select v-model="form.service_id" class="field" required>
          <option value="">Pilih layanan</option>
          <option v-for="s in services" :key="s.id" :value="s.id">
            {{ s.name }}
          </option>
        </select>
      </div>
      <div>
        <label class="label">Judul Pekerjaan</label><input v-model="form.title" class="field" required />
      </div>
      <div>
        <label class="label">Deskripsi pekerjaan</label><textarea v-model="form.description" class="field min-h-20"
          required />
      </div>
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="label">Tanggal mulai</label><input v-model="form.scheduled_at" type="date" class="field"
            required />
        </div>
        <div>
          <label class="label">Estimasi selesai</label><input v-model="form.expected_completion_at" type="date"
            class="field" required />
        </div>
      </div>
      <div>
        <label class="label">Biaya pekerjaan (Rp)</label><input v-model.number="form.agreed_price" type="number" min="0"
          class="field" required />
      </div>
      <div>
        <label class="label">Catatan (opsional)</label><textarea v-model="form.notes" class="field min-h-16" />
      </div>
      <p v-if="error" class="text-sm text-rose-600">{{ error }}</p>
      <p class="text-center text-[10px] text-slate-400">
        Pekerjaan baru disepakati setelah pelanggan menyetujui penawaran.
      </p>
    </form>
  </div>
</template>
<script setup>
import { onMounted, ref, nextTick, onUnmounted, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Send, FilePlus2, X, ArrowLeft, Paperclip } from "lucide-vue-next";
import { api, unwrap } from "../../services/api";
import { useAuth } from "../../stores/auth";
import { useConversationSse } from "../../composable/useConversationSse.js";
const auth = useAuth()
const route = useRoute(),
  router = useRouter(),
  conversation = ref(null),
  messages = ref([]),
  services = ref([]),
  message = ref(""),
  image = ref(null),
  imageName = ref(""),
  list = ref(null),
  offer = ref(false),
  saving = ref(false),
  error = ref("");
const form = ref({
  service_id: "",
  description: "",
  scheduled_at: "",
  expected_completion_at: "",
  agreed_price: "",
  notes: "",
});
const money = v => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(v || 0)
const latestMessageId = ref(0)
const sseUrl = import.meta.env.VITE_SSE_URL
const {
  connected,
  connecting,
  lastEventId,
  err,
  start,
  stop,
} = useConversationSse({
  url: sseUrl,

  // Sesuaikan dengan tempat penyimpanan token aplikasimu
  getToken: () => auth.state.token,

  // Gunakan cursor global hasil sinkronisasi pesan awal
  after: 0,

  async onMessage(message) {
    // Hanya tampilkan pesan untuk percakapan aktif
    if (
      Number(message.conversation_id) !==
      Number(route.params.id)
    ) {
      return;
    }

    // Hindari pesan duplikat
    const exists = messages.value.some(
      item => Number(item.id) === Number(message.id)
    );

    if (exists) return;

    message.message = JSON.parse(message.message)

    messages.value.push(message);
    await nextTick();

    // Scroll ke bawah
    if (list.value) {
      list.value.scrollTo({
        top: list.value.scrollHeight,
        behavior: "smooth"
      });
    }
  },

  onEvent(event) {
    console.log('SSE Event:', event);
  },
});
async function load() {
  try {
    const r = unwrap(await api.conversation(route.params.id));
    conversation.value = r.conversation;
    messages.value = r.messages.map(m => ({ ...m, message: JSON.parse(m.message) })) || [];
    services.value = unwrap(await api.services());
    if (messages.value) {
      // Setelah API selesai memuat pesan awal
      latestMessageId.value = messages.value.length ? messages.value.at(-1).id : 0
      lastEventId.value = latestMessageId.value;
    }
    await nextTick();
    if (list.value) list.value.scrollTop = list.value.scrollHeight;
    start()
  } catch (e) {
    error.value = e.message;
  }
}

onUnmounted(() => {
  stop();
});

function formatDateTime(_date) {
  const date = new Date(_date)
  return new Intl.DateTimeFormat(navigator.language, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(date)
}
function pick(e) {
  image.value = e.target.files?.[0] || null;
  imageName.value = image.value?.name || "";
}
async function send() {
  if (!message.value.trim()) return;
  const value = message.value;
  message.value = "";
  let payload;
  if (image.value) {
    payload = new FormData();
    payload.append("message", value);
    payload.append("image", image.value);
  } else payload = { message: value };
  await api.sendMessage(route.params.id, payload)
  // latestMessageId.value = lastResponse.id
  // lastEventId.value = latestMessageId.value;
  image.value = null;
  imageName.value = "";
  // await load()
  await nextTick();
  if (list.value) list.value.scrollTop = list.value.scrollHeight;
}
async function createOffer() {
  if (form.value.expected_completion_at < form.value.scheduled_at) {
    error.value = "Tanggal selesai tidak boleh sebelum tanggal mulai.";
    return;
  }
  saving.value = true;
  error.value = "";
  try {
    await api.createTask({
      ...form.value,
      conversation_id: Number(route.params.id),
      agreed_price: Number(form.value.agreed_price),
      customer_id: conversation.value.customer_id,
    });
    offer.value = false;
    alert("Penawaran berhasil dikirim. Menunggu persetujuan pelanggan.");
    form.value = {
      service_id: "",
      description: "",
      scheduled_at: "",
      expected_completion_at: "",
      agreed_price: "",
      notes: "",
    };
    // router.push("/tasks");
  } catch (e) {
    error.value = e.response?.data?.message || e.message;
  } finally {
    saving.value = false;
  }
}
onMounted(load);
</script>
