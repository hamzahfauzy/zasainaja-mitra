import axios from "axios";

export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== "false";
const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 20000,
  headers: { Accept: "application/json" },
});
http.interceptors.request.use((config) => {
  const token = localStorage.getItem("za_partner_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const demo = {
  dashboard: {
    active_services: 4,
    rating: 4.8,
    active_tasks: 3,
    completed_tasks: 24,
    unread_messages: 2,
  },
  categories: [
    { id: 1, name: "Konstruksi" },
    { id: 2, name: "Desain & Kreatif" },
    { id: 3, name: "Teknologi" },
    { id: 4, name: "Kebersihan" },
  ],
  services: [
    {
      id: 1,
      category_id: 1,
      category_name: "Konstruksi",
      name: "Renovasi Rumah",
      status: "active",
      portfolio_count: 3,
    },
    {
      id: 2,
      category_id: 1,
      category_name: "Konstruksi",
      name: "Pemasangan Keramik",
      status: "active",
      portfolio_count: 2,
    },
    {
      id: 3,
      category_id: 3,
      category_name: "Teknologi",
      name: "Pembuatan Website",
      status: "active",
      portfolio_count: 4,
    },
    {
      id: 4,
      category_id: 2,
      category_name: "Desain & Kreatif",
      name: "Desain Logo",
      status: "inactive",
      portfolio_count: 1,
    },
  ],
  portfolios: [
    {
      id: 1,
      title: "Renovasi Kamar Mandi",
      service_id: 1,
      service_name: "Renovasi Rumah",
      description: "Renovasi kamar mandi minimalis.",
      images: [],
    },
    {
      id: 2,
      title: "Pemasangan Keramik Ruang Tamu",
      service_id: 2,
      service_name: "Pemasangan Keramik",
      description: "Pemasangan keramik granit.",
      images: [],
    },
  ],
  conversations: [
    {
      id: 125,
      customer_name: "Andi Pratama",
      last_message: "Bisa mulai minggu depan?",
      last_message_at: "10:32",
      unread_count: 2,
    },
    {
      id: 126,
      customer_name: "Siti Rahma",
      last_message: "Terima kasih, saya tunggu.",
      last_message_at: "Kemarin",
      unread_count: 0,
    },
  ],
  messages: [
    {
      id: 1,
      sender: "customer",
      text: "Saya ingin renovasi kamar mandi.",
      time: "10:20",
    },
    {
      id: 2,
      sender: "partner",
      text: "Baik, apakah ada ukuran dan referensi?",
      time: "10:25",
    },
    {
      id: 3,
      sender: "customer",
      text: "Bisa mulai minggu depan?",
      time: "10:32",
    },
  ],
  tasks: [
    {
      id: 501,
      title: "Pembuatan website company profile",
      customer_name: "Andi Pratama",
      price: 3500000,
      status: "in_progress",
      start_date: "2026-12-10",
      estimated_end_date: "2026-12-20",
      description: "Website company profile responsif.",
    },
    {
      id: 502,
      title: "Renovasi kamar mandi",
      customer_name: "Siti Rahma",
      price: 5000000,
      status: "pending_approval",
      start_date: "2026-12-20",
      estimated_end_date: "2026-12-25",
      description: "Renovasi kamar mandi.",
    },
    {
      id: 503,
      title: "Desain logo usaha",
      customer_name: "Budi",
      price: 750000,
      status: "completed",
      start_date: "2026-11-01",
      estimated_end_date: "2026-11-05",
      description: "Pembuatan logo usaha.",
    },
  ],
  reviews: [
    {
      id: 1,
      customer_name: "Dewi Anggraini",
      rating: 5,
      comment: "Hasil pekerjaan sangat rapi dan komunikatif.",
      created_at: "2026-12-08",
      task_title: "Renovasi Rumah",
    },
    {
      id: 2,
      customer_name: "Rizky",
      rating: 4,
      comment: "Pengerjaan baik dan sesuai kesepakatan.",
      created_at: "2026-12-03",
      task_title: "Pembuatan Website",
    },
  ],
  notifications: [
    {
      id: 1,
      title: "Pesan baru",
      body: "Andi Pratama mengirim pesan.",
      time: "10:32",
      read: false,
    },
    {
      id: 2,
      title: "Ulasan baru",
      body: "Anda menerima ulasan bintang 5.",
      time: "Kemarin",
      read: true,
    },
  ],
  profile: {
    name: "Mitra ZasainAja",
    phone: "081234567890",
    email: "mitra@example.com",
    address: "Medan, Sumatera Utara",
    bio: "Penyedia jasa profesional.",
  },
};
const clone = (v) => JSON.parse(JSON.stringify(v));
const wait = () => new Promise((r) => setTimeout(r, 180));
let nextId = 900;

async function request(method, url, data) {
  if (!DEMO_MODE)
    return http.request({ method, url, data }).then((r) => r.data);
  await wait();
  const path = url.split("?")[0];
  if (method === "POST" && path === "/login") {
    if (!data.phone || !data.password)
      throw new Error("Nomor HP dan password wajib diisi.");
    return {
      data: {
        access_token: "demo-token",
        user: { name: "Mitra ZasainAja", phone: data.phone },
        partner: { approval_status: "approved" },
      },
    };
  }
  if (path === "/partner/dashboard") return { data: clone(demo.dashboard) };
  if (path === "/categories") return { data: clone(demo.categories) };
  if (path === "/services" && method === "GET")
    return { data: clone(demo.services) };
  if (path === "/services" && method === "POST") {
    const item = {
      id: ++nextId,
      ...data,
      category_name:
        demo.categories.find((c) => c.id == data.category_id)?.name ||
        "Kategori",
      status: "active",
      portfolio_count: 0,
    };
    demo.services.unshift(item);
    return { data: clone(item) };
  }
  if (path.startsWith("/services/")) {
    const id = Number(path.split("/")[2]),
      index = demo.services.findIndex((x) => x.id === id);
    if (index < 0) throw new Error("Layanan tidak ditemukan.");
    if (method === "PUT") {
      demo.services[index] = { ...demo.services[index], ...data };
      return { data: clone(demo.services[index]) };
    }
    if (method === "DELETE") {
      demo.services.splice(index, 1);
      return { data: { success: true } };
    }
  }
  if (path === "/portfolios" && method === "GET")
    return { data: clone(demo.portfolios) };
  if (path === "/portfolios" && method === "POST") {
    const item = {
      id: ++nextId,
      ...data,
      service_name:
        demo.services.find((s) => s.id == data.service_id)?.name || "",
      images: [],
    };
    demo.portfolios.unshift(item);
    return { data: clone(item) };
  }
  if (path.startsWith("/portfolios/") && method === "DELETE") {
    demo.portfolios = demo.portfolios.filter(
      (x) => x.id !== Number(path.split("/")[2]),
    );
    return { data: { success: true } };
  }
  if (path === "/conversations" && method === "GET")
    return { data: clone(demo.conversations) };
  if (path.startsWith("/conversations/") && method === "GET")
    return {
      data: {
        conversation: demo.conversations.find(
          (x) => x.id == path.split("/")[2],
        ),
        messages: clone(demo.messages),
      },
    };
  if (path.startsWith("/conversations/") && method === "POST") {
    demo.messages.push({
      id: ++nextId,
      sender: "partner",
      text: data.message || "Lampiran dikirim",
      time: new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
    return { data: { success: true } };
  }
  if (path === "/tasks" && method === "GET") return { data: clone(demo.tasks) };
  if (path === "/tasks" && method === "POST") {
    const item = {
      id: ++nextId,
      ...data,
      title: data.description,
      customer_name: "Pelanggan",
      status: "pending_approval",
    };
    demo.tasks.unshift(item);
    return { data: clone(item) };
  }
  if (path.startsWith("/tasks/") && method === "GET")
    return { data: clone(demo.tasks.find((x) => x.id == path.split("/")[2])) };
  if (path.endsWith("/start") && method === "POST") {
    const id = Number(path.split("/")[2]);
    const t = demo.tasks.find((x) => x.id === id);
    if (t) t.status = "in_progress";
    return { data: t };
  }
  if (path.endsWith("/completion-request") && method === "POST") {
    const id = Number(path.split("/")[2]);
    const t = demo.tasks.find((x) => x.id === id);
    if (t) t.status = "completion_requested";
    return { data: t };
  }
  if (path === "/reviews") return { data: clone(demo.reviews) };
  if (path === "/notifications") return { data: clone(demo.notifications) };
  if (path === "/partner/profile" && method === "GET")
    return { data: clone(demo.profile) };
  if (path === "/partner/profile" && method === "PUT") {
    demo.profile = { ...demo.profile, ...data };
    return { data: clone(demo.profile) };
  }
  if (path === "/partner/password" && method === "PUT")
    return { data: { success: true } };
  if (path === "/logout") return { data: { success: true } };
  return { data: [] };
}
export const api = {
  login: (d) => request("POST", "/login", d),
  updateFcmToken: (d) => request("POST", "/register-fcm-token", d),
  logout: () => request("POST", "/logout"),
  dashboard: () => request("GET", "/partner/dashboard"),
  categories: () => request("GET", "/service-categories"),
  services: () => request("GET", "/partner/services"),
  createService: (d) => request("POST", "/partner/services", d),
  updateService: (id, d) => request("PUT", `/partner/services/${id}`, d),
  deleteService: (id) => request("DELETE", `/partner/services/${id}`),
  portfolios: () => request("GET", "/partner/portfolios"),
  createPortfolio: (d) => request("POST", "/partner/portfolios", d),
  deletePortfolio: (id) => request("DELETE", `/partner/portfolios/${id}`),
  conversations: () => request("GET", "/conversations"),
  conversation: (id) => request("GET", `/conversations/${id}`),
  sendMessage: (id, d) => request("POST", `/conversations/${id}`, d),
  tasks: () => request("GET", "/partner/tasks"),
  task: (id) => request("GET", `/partner/tasks/${id}`),
  createTask: (d) => request("POST", "/partner/tasks/offers", d),
  startTask: (id) => request("PATCH", `/partner/tasks/${id}/start`),
  requestCompletion: (id) =>
    request("POST", `/partner/tasks/${id}/completion-request`),
  reviews: () => request("GET", "/reviews"),
  notifications: () => request("GET", "/notifications"),
  profile: () => request("GET", "/partner/profile"),
  updateProfile: (d) => request("PUT", "/partner/profile", d),
  updatePassword: (d) => request("PUT", "/partner/password", d),
};
export function unwrap(result) {
  return result?.data ?? result;
}
