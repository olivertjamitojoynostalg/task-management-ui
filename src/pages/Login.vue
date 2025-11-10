<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div
      class="w-full max-w-md bg-white rounded-xl shadow-md p-8 space-y-6 border border-gray-100"
    >
      <!-- Header -->
      <div class="text-center">
        <h1 class="text-2xl font-bold text-gray-900">
          Welcome to Task Tracker
        </h1>
        <p class="text-sm text-gray-500 mt-1">Sign in to access your account</p>
      </div>

      <!-- Login Form -->
      <form @submit.prevent="login" class="space-y-5">
        <!-- Email -->
        <div>
          <label
            for="email"
            class="block text-sm font-medium text-gray-700 mb-1"
          >
            Email
          </label>
          <input
            v-model="form.email"
            type="email"
            id="email"
            class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="you@example.com"
            required
          />
        </div>

        <!-- Password -->
        <div>
          <label
            for="password"
            class="block text-sm font-medium text-gray-700 mb-1"
          >
            Password
          </label>
          <div class="relative">
            <input
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              id="password"
              class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 pr-10"
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              @click="togglePassword"
              class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
            >
              <svg
                v-if="!showPassword"
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M3 3l18 18M10.477 10.477A3 3 0 0013.5 13.5m1.06-1.06A8.458 8.458 0 0112 19.5c-4.477 0-8.268-2.943-9.542-7a8.466 8.466 0 013.388-4.412m4.162-1.484A8.459 8.459 0 0112 4.5c4.477 0 8.268 2.943 9.542 7a8.46 8.46 0 01-1.249 2.31"
                />
              </svg>
            </button>
          </div>
        </div>

        <!-- Login Button -->
        <button
          type="submit"
          class="w-full flex justify-center py-2.5 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none"
        >
          Sign In
        </button>

        <!-- OR Divider -->
        <div class="flex items-center justify-center my-4">
          <div class="border-t border-gray-300 w-1/3"></div>
          <span class="mx-2 text-gray-500 text-sm">OR</span>
          <div class="border-t border-gray-300 w-1/3"></div>
        </div>

        <!-- Google Login -->
        <button
          type="button"
          @click="loginWithGoogle"
          class="w-full flex justify-center items-center py-2.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
        >
          <img src="/google-icon.svg" alt="Google" class="w-5 h-5 mr-2" />
          Sign in with Google
        </button>

        <!-- Error Message -->
        <p v-if="error" class="text-sm text-red-600 text-center">
          {{ error }}
        </p>
      </form>

      <!-- Footer -->
      <div class="text-center text-sm text-gray-500">
        Don’t have an account?
        <router-link
          to="/register"
          class="text-indigo-600 hover:text-indigo-500 font-medium"
        >
          Sign up
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import axiosClient from "../axios"
import { onMounted } from "vue"
import { useRoute } from "vue-router"

const router = useRouter()
const form = ref({ email: "", password: "" })
const showPassword = ref(false)
const error = ref("")
const route = useRoute()

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

onMounted(() => {
  const errorMessage = route.query.error
  if (errorMessage) {
    error.value = errorMessage
  }
})

const login = async () => {
  error.value = ""
  try {
    await axiosClient.get("/sanctum/csrf-cookie")
    const response = await axiosClient.post("/login", form.value)
    localStorage.setItem("auth_token", response.data.token)
    router.push({ name: "Dashboard" })
  } catch (err) {
    console.error("Login failed:", err)
    if (err.response?.status === 401) {
      error.value = "Invalid credentials."
    } else {
      error.value = "Something went wrong. Please try again."
    }
  }
}

const loginWithGoogle = () => {
  window.location.href = `${
    import.meta.env.VITE_API_URL
  }/api/auth/google/redirect`
}
</script>
