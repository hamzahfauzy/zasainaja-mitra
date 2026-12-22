<template>
  <nav
    class="fixed inset-x-0 bottom-0 z-40 border-t border-slate-100 bg-white safe-bottom"
  >
    <div class="mx-auto grid max-w-3xl grid-cols-5 px-2 pt-2">
      <RouterLink
        v-for="item in items"
        :key="item.to"
        :to="item.to"
        class="flex flex-col items-center gap-1 py-1 text-[10px] font-medium relative"
        :class="active(item.to) ? 'text-blue-600' : 'text-slate-400'"
      >
        <component
          :is="item.icon"
          :size="20"
          :stroke-width="active(item.to) ? 2.5 : 1.8"
        />
        <span v-if="item.notify && badge.state.chats" class="absolute right-3 top-0 flex h-2 w-2 p-2 items-center justify-center rounded-full bg-red-500 text-white">{{badge.state.chats}}</span>
        <span>{{ item.label }}</span>
      </RouterLink>
    </div>
  </nav>
</template>
<script setup>
import { useRoute, RouterLink } from "vue-router";
import {
  Home,
  BriefcaseBusiness,
  MessageCircle,
  ClipboardList,
  UserRound,
} from "lucide-vue-next";
import { badge } from "../stores/badge";
const route = useRoute();
const items = [
  { to: "/", label: "Beranda", icon: Home },
  { to: "/services", label: "Layanan", icon: BriefcaseBusiness },
  {
    to: "/chats",
    label: "Chat",
    icon: MessageCircle,
    notify: true,
    notifyCount: 10,
  },
  { to: "/tasks", label: "Pekerjaan", icon: ClipboardList },
  { to: "/profile", label: "Profil", icon: UserRound },
];
const active = (to) =>
  to === "/" ? route.path === "/" : route.path.startsWith(to);
</script>
