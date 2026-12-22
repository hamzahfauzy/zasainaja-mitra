<template>
  <div class="space-y-6">
    <section class="rounded-3xl bg-gradient-to-br from-blue-700 to-blue-500 p-5 text-white shadow-lg shadow-blue-200">
      <p class="text-sm text-blue-100">Selamat datang,</p>
      <h1 class="mt-1 text-2xl font-bold">{{ auth.state.user?.name || 'Mitra ZasainAja' }}</h1>
      <p class="mt-2 max-w-xs text-xs leading-5 text-blue-100">Kelola layanan, percakapan, dan pekerjaan Anda dalam satu
        aplikasi.</p>
      <div class="mt-4 flex gap-2"><button @click="$router.push('/services')"
          class="rounded-xl bg-white px-4 py-2 text-xs font-bold text-blue-700">Kelola Layanan</button><button
          @click="$router.push('/tasks')"
          class="rounded-xl border border-white/40 px-4 py-2 text-xs font-semibold text-white">Lihat Pekerjaan</button>
      </div>
    </section>
    <section>
      <div class="mb-3 flex items-center justify-between">
        <h2 class="section-title">Ringkasan Aktivitas</h2><span class="text-[11px] text-slate-400">Saat ini</span>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <StatCard :icon="BriefcaseBusiness" :value="stats.active_services ?? '-'" label="Layanan Aktif" />
        <StatCard :icon="Star" :value="stats.rating ?? '-'" label="Rating Rata-rata"
          tone="bg-amber-50 text-amber-600" />
        <StatCard :icon="ClipboardList" :value="stats.active_jobs ?? '-'" label="Pekerjaan Aktif"
          tone="bg-violet-50 text-violet-600" />
        <StatCard :icon="CheckCircle2" :value="stats.completed_jobs ?? '-'" label="Pekerjaan Selesai"
          tone="bg-emerald-50 text-emerald-600" />
      </div>
    </section>
    <section>
      <h2 class="section-title mb-3">Menu Utama</h2>
      <div class="grid grid-cols-4 gap-2">
        <button v-for="m in menus" :key="m.label" @click="$router.push(m.to)"
          class="flex flex-col items-center gap-2 rounded-2xl border border-slate-100 bg-white p-3 shadow-soft"><span
            class="grid h-11 w-11 place-items-center rounded-2xl bg-blue-50 text-blue-600">
            <component :is="m.icon" :size="21" />
          </span><span class="text-[11px] font-semibold text-slate-600">{{ m.label }}</span></button>
      </div>
    </section>
    <section>
      <div class="mb-3 flex items-center justify-between">
        <h2 class="section-title">Percakapan Terbaru</h2><button @click="$router.push('/chats')"
          class="text-xs font-semibold text-blue-600">Lihat semua</button>
      </div>
      <div v-if="chats.length"
        class="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white px-4 shadow-soft"><button
          v-for="c in chats.slice(0, 2)" :key="c.id" @click="$router.push(`/chats/${c.id}`)"
          class="flex w-full items-center gap-3 py-3 text-left">
          <div class="grid h-10 w-10 place-items-center rounded-full bg-blue-50 text-sm font-bold text-blue-600">
            {{ c.other_name?.charAt(0) }}</div>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold">{{ c.other_name }}</p>
            <p class="truncate text-xs text-slate-500">{{lastMessage(c) }}</p>
          </div><span v-if="c.unread_count" class="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] text-white">{{
            c.unread_count }}</span>
        </button></div>
      <p v-else class="empty-state">Belum ada percakapan.</p>
    </section>
  </div>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { BriefcaseBusiness, Star, ClipboardList, CheckCircle2, UserRound, Images, MessageCircle, MessageSquareText } from 'lucide-vue-next'
import { api, unwrap } from '../../services/api'
import { useAuth } from '../../stores/auth'
import StatCard from '../../components/StatCard.vue'
const router = useRouter(), auth = useAuth(), stats = ref({}), chats = ref([])
const menus = [{ label: 'Profil', to: '/profile', icon: UserRound }, { label: 'Layanan', to: '/services', icon: BriefcaseBusiness }, { label: 'Portofolio', to: '/portfolios', icon: Images }, { label: 'Ulasan', to: '/reviews', icon: Star }]
const lastMessage = (c) => {
  try {
    const message = JSON.parse(c.last_message)
    return c.last_message_type === 'TASK' ? "[Pekerjaan] " + message.title : message.text
  } catch {
    return ''
  }
}
onMounted(async () => { try { stats.value = unwrap(await api.dashboard()).summary; chats.value = unwrap(await api.conversations()) } catch (e) { } })
</script>