import { createRouter, createWebHashHistory, createWebHistory } from "vue-router";
import { useAuth } from "../stores/auth";
import AppShell from "../layouts/AppShell.vue";
import LoginPage from "../pages/auth/LoginPage.vue";
import DashboardPage from "../pages/dashboard/DashboardPage.vue";
import ServicesPage from "../pages/services/ServicesPage.vue";
import PortfoliosPage from "../pages/portfolios/PortfoliosPage.vue";
import ChatListPage from "../pages/chat/ChatListPage.vue";
import ChatDetailPage from "../pages/chat/ChatDetailPage.vue";
import TasksPage from "../pages/tasks/TasksPage.vue";
import TaskDetailPage from "../pages/tasks/TaskDetailPage.vue";
import ReviewsPage from "../pages/reviews/ReviewsPage.vue";
import ProfilePage from "../pages/profile/ProfilePage.vue";
import NotificationsPage from "../pages/notifications/NotificationsPage.vue";
import PasswordPage from "../pages/profile/PasswordPage.vue";

const routes = [
  {
    path: "/login",
    component: LoginPage,
    meta: { guest: true, title: "Masuk" },
  },
  {
    path: "/",
    component: AppShell,
    meta: { auth: true },
    children: [
      { path: "", component: DashboardPage, meta: { title: "Beranda" } },
      { path: "services", component: ServicesPage, meta: { title: "Layanan" } },
      {
        path: "portfolios",
        component: PortfoliosPage,
        meta: { title: "Portofolio" },
      },
      { path: "chats", component: ChatListPage, meta: { title: "Chat" } },

      { path: "tasks", component: TasksPage, meta: { title: "Pekerjaan" } },
      {
        path: "tasks/:id",
        component: TaskDetailPage,
        meta: { title: "Detail Pekerjaan" },
      },
      { path: "reviews", component: ReviewsPage, meta: { title: "Ulasan" } },
      {
        path: "profile",
        component: ProfilePage,
        meta: { title: "Profil Mitra" },
      },
      {
        path: "password",
        component: PasswordPage,
        meta: { title: "Ubah Password" },
      },
      {
        path: "notifications",
        component: NotificationsPage,
        meta: { title: "Notifikasi" },
      },
    ],
  },
  {
    path: "/chats/:id",
    component: ChatDetailPage,
    meta: { title: "Percakapan" },
  },
  { path: "/:pathMatch(.*)*", redirect: "/" },
];
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});
router.beforeEach((to) => {
  const auth = useAuth();
  if (to.meta.auth && !auth.isLoggedIn.value) return "/login";
  if (to.meta.guest && auth.isLoggedIn.value) return "/";
});
export default router;
