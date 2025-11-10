import { createWebHistory, createRouter } from "vue-router"
import useUserStore from "./store/user"

const routes = [
  {
    path: "/login",
    name: "Login",
    component: () => import("./pages/Login.vue"),
  },
  {
    path: "/register",
    name: "Register",
    component: () => import("./pages/Register.vue"),
  },
  {
    path: "/",
    beforeEnter: async (to, from, next) => {
      try {
        const userStore = useUserStore()
        await userStore.fetchUser()
        next()
      } catch (error) {
        next(false)
      }
    },
    children: [
      {
        path: "",
        name: "Dashboard",
        component: () => import("./pages/Dashboard.vue"),
      },
      {
        path: "boards/:id",
        name: "BoardView",
        component: () => import("./pages/BoardView.vue"),
      },
      {
        path: "profile",
        name: "Profile",
        component: () => import("./pages/Profile.vue"),
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("./pages/NotFound.vue"),
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
