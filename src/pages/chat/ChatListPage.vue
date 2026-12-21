<template>
  <div class="space-y-4">
    <div>
      <h2 class="section-title">Percakapan</h2>
      <p class="text-xs text-slate-500">Komunikasi dengan pelanggan.</p>
    </div>
    <div v-if="!items.length" class="empty-state">Belum ada percakapan aktif.</div>
    <button v-for="c in items" :key="c.id" @click="$router.push(`/chats/${c.id}`)"
      class="flex w-full items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-soft">
      <div class="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-blue-50 font-bold text-blue-600">
        {{ c.other_name?.charAt(0) ?? "C" }}</div>
      <div class="min-w-0 flex-1">
        <div class="flex justify-between gap-2">
          <p class="truncate text-sm font-bold">{{ c.other_name ?? "Pelanggan" }}</p><span
            class="shrink-0 text-[10px] text-slate-400">{{ c.last_message_at }}</span>
        </div>
        <p class="mt-1 truncate text-xs text-slate-500">{{ lastMessage(c) }}</p>
      </div><span v-if="c.unread_count"
        class="grid h-5 min-w-5 place-items-center rounded-full bg-blue-600 px-1 text-[10px] text-white">{{
          c.unread_count }}</span>
    </button>
  </div>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import { api, unwrap } from '../../services/api'
const items = ref([])
onMounted(async () => { try { items.value = unwrap(await api.conversations()) } catch (e) { } })

const lastMessage = (c) => {
  try {
    const message = JSON.parse(c.last_message)
    return message.message_type === 'TASK' ? "[Pekerjaan] " + message.title : message.text
  } catch {
    return ''
  }
}
</script>