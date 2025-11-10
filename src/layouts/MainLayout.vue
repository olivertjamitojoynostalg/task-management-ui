<script setup>
import { useRouter } from "vue-router"
import axiosClient from "../axios"
import useUserStore from "../store/user"
import { User as UserIcon } from "lucide-vue-next"
import { computed } from "vue"

const router = useRouter()
const userStore = useUserStore()
const user = userStore.user

const logout = async () => {
  try {
    await axiosClient.post("/logout")
    router.push({ name: "Login" })
  } catch (error) {
    console.error("Logout failed:", error)
  }
}

// ✅ Compute correct avatar URL
const avatarUrl = computed(() => {
  if (!user?.avatar) return null

  // If full URL (http/https), return as is
  if (user.avatar.startsWith("http")) {
    return user.avatar
  }

  // Else prepend backend API URL from .env
  return `${import.meta.env.VITE_API_URL}${user.avatar}`
})
</script>

<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <header class="flex items-center justify-between mb-6">
      <div class="flex items-center space-x-3">
        <!-- Avatar or placeholder -->
        <div
          class="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden"
        >
          <img
            v-if="avatarUrl"
            :src="avatarUrl"
            alt="User Avatar"
            class="w-full h-full object-cover"
          />
          <UserIcon v-else class="w-6 h-6 text-gray-500" />
        </div>

        <div>
          <h1 class="text-xl font-bold">Hello, {{ user?.name }}</h1>
          <p v-if="user?.email" class="text-sm text-gray-500">
            {{ user.email }}
          </p>
        </div>
      </div>

      <button
        @click="logout"
        class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Logout
      </button>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>
