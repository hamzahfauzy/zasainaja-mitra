<template>
  <div class="space-y-4">
    <section
      class="rounded-2xl bg-gradient-to-br from-blue-700 to-blue-500 p-5 text-white"
    >
      <div
        class="grid h-14 w-14 place-items-center rounded-full bg-white/20 text-xl font-bold"
      >
        {{ (profile.name || "M").charAt(0) }}
      </div>
      <h2 class="mt-3 text-xl font-bold">{{ profile.name }}</h2>
      <p class="text-sm text-blue-100">{{ profile.phone }}</p>
    </section>
    <form
      class="space-y-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft"
      @submit.prevent="save"
    >
      <h3 class="font-bold">Informasi Profil</h3>
      <div>
        <label class="label">Nama Mitra</label
        ><input v-model="profile.name" class="field" required />
      </div>
      <div>
        <label class="label">Nomor HP</label
        ><input v-model="profile.phone" class="field" type="tel" required />
      </div>
      <div>
        <label class="label">Email</label
        ><input v-model="profile.email" class="field" type="email" />
      </div>
      <div>
        <label class="label">Alamat</label
        ><textarea v-model="profile.address" class="field min-h-20" />
      </div>
      <div>
        <label class="label">Deskripsi/Bio</label
        ><textarea v-model="profile.bio" class="field min-h-20" />
      </div>
      <button class="btn-primary" :disabled="saving">
        {{ saving ? "Menyimpan..." : "Simpan Profil" }}
      </button>
      <p v-if="message" class="text-sm text-emerald-600">{{ message }}</p>
    </form>
    <div
      class="space-y-1 rounded-2xl border border-slate-100 bg-white p-2 shadow-soft"
    >
      <button
        @click="$router.push('/password')"
        class="flex w-full items-center justify-between rounded-xl p-3 text-sm font-medium"
      >
        <span class="flex items-center gap-3"
          ><KeyRound :size="18" /> Ubah Password</span
        ><ChevronRight :size="18" /></button
      ><button
        @click="logout"
        class="flex w-full items-center gap-3 rounded-xl p-3 text-sm font-semibold text-rose-600"
      >
        <LogOut :size="18" /> {{ loading ? "Loading..." : "Logout" }}
      </button>
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { KeyRound, ChevronRight, LogOut } from "lucide-vue-next";
import { api, unwrap } from "../../services/api";
import { useAuth } from "../../stores/auth";
const profile = ref({}),
  saving = ref(false),
  message = ref(""),
  auth = useAuth(),
  loading = ref(false),
  router = useRouter();
onMounted(async () => {
  try {
    profile.value = unwrap(await api.profile());
  } catch (e) {}
});
async function save() {
  saving.value = true;
  message.value = "";
  try {
    await api.updateProfile(profile.value);
    message.value = "Profil berhasil disimpan.";
  } catch (e) {
    message.value = e.message;
  } finally {
    saving.value = false;
  }
}
async function logout() {
  if (confirm("Keluar dari akun?")) {
    try {
      loading.value = true
      await api.logout();
      loading.value = false
    } catch (e) {}
    auth.logout();
    router.replace("/login");
  }
}
</script>
