<template>
  <header class="sticky top-0 z-30 border-b border-slate-100 bg-white/95 backdrop-blur safe-top">
    <div class="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
      <div class="flex items-center gap-2">
        <button v-if="back" @click="$router.back()" class="rounded-xl p-2 text-slate-600 hover:bg-slate-100"><ChevronLeft :size="21"/></button>
        <img v-else src="../assets/icon.png" alt="zasainaja.id logo" class="grid h-9 w-9 place-items-center">
        <div><p class="text-sm font-bold text-slate-900">{{ title || 'ZasainAja Partner' }}</p><p v-if="subtitle" class="text-[11px] text-slate-500">{{ subtitle }}</p></div>
      </div>
      <button v-if="!back" @click="$router.push('/notifications')" class="relative rounded-xl p-2 text-slate-600 hover:bg-slate-100">
        <Bell :size="20"/>
        <span v-if="badge.state.notifications" class="absolute text-[10px] right-0 top-0 flex h-2 w-2 p-2 items-center justify-center rounded-full bg-red-500 text-white">{{badge.state.notifications}}</span>
      </button>
    </div>
  </header>
</template>
<script setup>
import { Bell, ChevronLeft } from 'lucide-vue-next'
import { badge } from '../stores/badge';
defineProps({ title: String, subtitle: String, back: Boolean })
</script>