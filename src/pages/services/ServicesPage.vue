<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between"><div><h2 class="section-title">Jasa & Layanan</h2><p class="text-xs text-slate-500">Kelola layanan yang ditawarkan.</p></div><button @click="openCreate" class="btn-primary !w-auto px-3"><Plus :size="17"/> Tambah</button></div>
    <div v-if="loading" class="empty-state">Memuat layanan...</div>
    <div v-else-if="!items.length" class="empty-state">Belum ada layanan. Tambahkan layanan pertama Anda.</div>
    <div v-else class="space-y-3">
      <article v-for="item in items" :key="item.id" class="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft">
        <div class="flex items-start justify-between gap-3"><div class="min-w-0"><p class="text-[11px] font-medium text-blue-600">{{item.category_name}}</p><h3 class="mt-1 font-bold text-slate-800">{{item.name}}</h3><p class="mt-1 text-xs text-slate-500">{{item.portfolio_count || 0}} portofolio</p></div><StatusBadge :status="item.status || 'active'"/></div>
        <div class="mt-4 flex gap-2 border-t border-slate-100 pt-3"><button @click="showPortfolio(item)" class="action-link"><Images :size="15"/> Portofolio</button><button @click="openEdit(item)" class="action-link"><Pencil :size="15"/> Edit</button><button @click="remove(item)" class="action-link text-rose-600"><Trash2 :size="15"/> Hapus</button></div>
      </article>
    </div>
    <div v-if="modal" class="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 p-0 sm:items-center sm:p-4" @click.self="modal=false">
      <form @submit.prevent="save" class="w-full max-w-lg space-y-4 rounded-t-3xl bg-white p-5 pb-8 sm:rounded-3xl">
        <div class="flex items-center justify-between"><h3 class="text-lg font-bold">{{editing?'Edit':'Tambah'}} Layanan</h3><button type="button" @click="modal=false"><X/></button></div>
        <div><label class="label">Kategori</label><select v-model="form.category_id" class="field" required><option value="">Pilih kategori</option><option v-for="c in categories" :key="c.id" :value="c.id">{{c.name}}</option></select></div>
        <div><label class="label">Nama Jasa/Layanan</label><input v-model="form.name" class="field" placeholder="Contoh: Renovasi Rumah" required maxlength="120"/></div>
        <p v-if="error" class="text-sm text-rose-600">{{error}}</p><button class="btn-primary" :disabled="saving">{{saving?'Menyimpan...':'Simpan'}}</button>
      </form>
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import { Plus, Images, Pencil, Trash2, X } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import { api, unwrap } from '../../services/api'
import StatusBadge from '../../components/StatusBadge.vue'
const router=useRouter(), items=ref([]), categories=ref([]), loading=ref(true), modal=ref(false), editing=ref(null), saving=ref(false), error=ref('')
const form=ref({category_id:'',name:''})
async function load(){loading.value=true;try{items.value=unwrap(await api.services());categories.value=unwrap(await api.categories())}catch(e){error.value=e.message}finally{loading.value=false}}
function openCreate(){editing.value=null;form.value={category_id:'',name:''};error.value='';modal.value=true}
function openEdit(x){editing.value=x;form.value={category_id:x.category_id,name:x.name};error.value='';modal.value=true}
async function save(){saving.value=true;error.value='';try{if(editing.value)await api.updateService(editing.value.id,form.value);else await api.createService(form.value);modal.value=false;await load()}catch(e){error.value=e.response?.data?.message||e.message}finally{saving.value=false}}
async function remove(x){if(confirm(`Hapus layanan "${x.name}"?`)){try{await api.deleteService(x.id);await load()}catch(e){alert(e.message)}}}
function showPortfolio(x){router.push({path:'/portfolios',query:{service_id:x.id}})}
onMounted(load)
</script>