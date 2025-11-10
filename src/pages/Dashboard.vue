<template>
  <MainLayout>
    <div>
      <h2 class="text-lg font-semibold mb-4 text-gray-800">My Boards</h2>

      <!-- Boards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div
          v-for="board in boards"
          :key="board.id"
          class="p-5 bg-white shadow rounded-lg border border-gray-100 hover:shadow-md cursor-pointer transition"
          @click="goToBoard(board.id)"
        >
          <h3 class="text-lg font-semibold text-gray-800">{{ board.name }}</h3>
          <p class="text-sm text-gray-500 mt-1">
            {{ board.description || "No description" }}
          </p>
        </div>
      </div>

      <!-- Create Button -->
      <button
        @click="showModal = true"
        class="mt-6 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
      >
        + Create New Board
      </button>
    </div>

    <Modal
      v-model="showModal"
      title="Create New Board"
      confirmText="Create"
      cancelText="Cancel"
      @confirm="createBoard"
    >
      <input
        v-model="newBoardName"
        type="text"
        placeholder="Board Name"
        class="w-full border border-gray-300 rounded p-2 mb-4"
      />
    </Modal>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted } from "vue"
import axiosClient from "../axios"
import { useRouter } from "vue-router"
import MainLayout from "../layouts/MainLayout.vue"
import Modal from "../components/Modal.vue"

const router = useRouter()
const user = ref({})
const boards = ref([])

const showModal = ref(false)
const newBoardName = ref("")

onMounted(async () => {
  try {
    const { data: userData } = await axiosClient.get("/api/user")
    user.value = userData

    const { data: boardsData } = await axiosClient.get("/api/boards")
    boards.value = boardsData
  } catch (error) {
    console.error("Failed to fetch data:", error)
  }
})

const createBoard = async () => {
  if (!newBoardName.value) return

  try {
    const { data } = await axiosClient.post("/api/boards", {
      name: newBoardName.value,
    })

    // Add the new board to the list dynamically
    boards.value.push(data)

    // Reset modal
    newBoardName.value = ""
    showModal.value = false
  } catch (error) {
    console.error("Failed to create board:", error)
  }
}

const goToBoard = (id) => {
  router.push({ name: "BoardView", params: { id } })
}
</script>
