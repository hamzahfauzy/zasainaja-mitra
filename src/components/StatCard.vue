<template>
  <div class="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft">
    <div class="mb-3 flex h-9 w-9 items-center justify-center rounded-xl" :class="tone"><component :is="icon" :size="19"/></div>
    <p class="text-2xl font-extrabold tracking-tight text-slate-900">{{ value }}</p>
    <p class="mt-1 text-xs text-slate-500">{{ label }}</p>
  </div>
</template>
<script setup>
defineProps({ icon: [Object, Function], value: [String, Number], label: String, tone: {type:String,default:'bg-blue-50 text-blue-600'} })
</script>