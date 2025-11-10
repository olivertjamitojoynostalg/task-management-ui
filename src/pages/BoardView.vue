<template>
  <MainLayout>
    <!-- Back Button -->
    <div class="mb-6">
      <button
        @click="router.push('/')"
        class="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800 font-medium"
      >
        <span>⬅</span>
        <span>Back to Boards</span>
      </button>
    </div>

    <!-- Board Title -->
    <h2 class="text-2xl font-bold mb-4">Board #{{ boardId }}</h2>

    <!-- Draggable Columns -->
    <draggable
      v-model="columns"
      group="columns"
      item-key="id"
      class="grid grid-cols-1 md:grid-cols-3 gap-6"
      @end="onColumnDrop"
    >
      <template #item="{ element: column }">
        <div
          class="bg-white rounded-lg shadow p-4 border border-gray-100 flex flex-col"
        >
          <div class="flex justify-between items-center mb-4">
            <h2 class="font-semibold text-lg text-gray-800">
              {{ column.name }}
            </h2>
            <button
              @click="deleteColumn(column.id)"
              class="text-red-500 hover:text-red-700 text-sm"
              title="Delete column"
            >
              ✖
            </button>
          </div>

          <!-- Draggable Tasks -->
          <draggable
            v-model="column.tasks"
            group="tasks"
            item-key="id"
            class="space-y-3 flex-1 min-h-[50px]"
            @end="onTaskDrop($event, column)"
          >
            <template #item="{ element: task }">
              <div
                class="bg-gray-50 border border-gray-200 rounded-lg p-3 hover:bg-gray-100 transition"
              >
                <h3 class="font-medium text-gray-800">{{ task.title }}</h3>
                <p class="text-sm text-gray-500">{{ task.description }}</p>
                <div class="flex justify-between mt-2 text-xs text-gray-400">
                  <span>👤 {{ task.assignee }}</span>
                  <span>🕒 {{ task.dueDate }}</span>
                </div>
              </div>
            </template>
          </draggable>

          <button
            class="mt-4 w-full text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            + Add Task
          </button>
        </div>
      </template>
    </draggable>

    <!-- Add Column -->
    <div class="mt-6">
      <button
        @click="addColumn"
        class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
      >
        + Add New Column
      </button>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { useRoute, useRouter } from "vue-router"
import draggable from "vuedraggable"
import axiosClient from "../axios"
import MainLayout from "../layouts/MainLayout.vue"

const router = useRouter()
const route = useRoute()
const boardId = route.params.id

const user = ref({})
const columns = ref([])

// Load user and static board (temporary)
onMounted(async () => {
  try {
    const { data } = await axiosClient.get("/api/user")
    user.value = data

    // For now static mock data
    columns.value = [
      {
        id: 1,
        name: "To Do",
        tasks: [
          {
            id: 1,
            title: "Setup Project Repo",
            description: "Initialize Laravel & Vue app",
            assignee: "You",
            dueDate: "Oct 30",
          },
          {
            id: 2,
            title: "Design DB Schema",
            description: "Define tables structure",
            assignee: "You",
            dueDate: "Oct 31",
          },
        ],
      },
      {
        id: 2,
        name: "In Progress",
        tasks: [
          {
            id: 3,
            title: "Google Auth",
            description: "Laravel + Sanctum + Vue",
            assignee: "You",
            dueDate: "Nov 1",
          },
        ],
      },
      {
        id: 3,
        name: "Done",
        tasks: [
          {
            id: 4,
            title: "Setup UI Layout",
            description: "Header & base components",
            assignee: "You",
            dueDate: "Oct 29",
          },
        ],
      },
    ]

    // Later:
    // const board = await axiosClient.get(`/api/boards/${boardId}`)
    // columns.value = board.data.columns
  } catch (error) {
    console.error("Failed to load board:", error)
  }
})

const addColumn = () => {
  const newId = columns.value.length + 1
  columns.value.push({
    id: newId,
    name: `New Column ${newId}`,
    tasks: [],
  })
}

const deleteColumn = (id) => {
  columns.value = columns.value.filter((c) => c.id !== id)
}

const onColumnDrop = (event) => {
  console.log(
    "Columns reordered:",
    columns.value.map((c) => c.name)
  )
  // Later: await axiosClient.put(`/api/boards/${boardId}/reorder-columns`, { columns: columns.value })
}

// Handle task drag/drop
const onTaskDrop = async (event, targetColumn) => {
  const movedTask = event.item.__draggable_context.element
  console.log("Moved task:", movedTask)
  console.log("New column:", targetColumn.name)

  // TODO: update backend when ready
  // await axiosClient.put(`/api/tasks/${movedTask.id}`, {
  //   column_id: targetColumn.id
  // })
}
</script>

<style scoped>
.min-h-\[50px\] {
  min-height: 50px;
}
</style>
