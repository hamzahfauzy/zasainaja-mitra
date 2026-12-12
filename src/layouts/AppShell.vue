<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader :title="route.meta.title || 'ZasainAja Partner'"/>
    <main class="mx-auto min-h-[calc(100vh-8rem)] max-w-3xl px-4 pb-28 pt-5"><RouterView/></main>
    <BottomNav/>
  </div>
</template>
<script setup>
import { RouterView, useRoute } from 'vue-router'
import AppHeader from '../components/AppHeader.vue'
import BottomNav from '../components/BottomNav.vue'
const route = useRoute()
</script>