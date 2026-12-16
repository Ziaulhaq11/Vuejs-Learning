import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL), // To go back and fourth
    routes: [
        {
            path: "/test",
            name: "home",
            component: HomeView
        }
    ]
})

export default router