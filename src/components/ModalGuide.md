# ✅ Modal Component Guide (`Modal.vue`)

This guide will help you quickly remember how to use the reusable `Modal.vue` component for:
✔️ Confirmation dialogs  
✔️ Forms inside modals (e.g., Create Board)  
✔️ Simple message popups

---

## ✅ 1. How to Import & Use

```vue
<script setup>
import Modal from "../components/Modal.vue"
import { ref } from "vue"

const showModal = ref(false)
</script>

<template>
  <button @click="showModal = true">Open Modal</button>

  <Modal
    v-model="showModal"
    title="Example Modal"
    confirmText="Confirm"
    cancelText="Cancel"
    @confirm="handleConfirm"
  >
    <p>This is dynamic content inside the modal.</p>
  </Modal>
</template>
```

---

## ✅ 2. Props You Can Use

| Prop          | Type    | Description                 |
| ------------- | ------- | --------------------------- |
| `v-model`     | Boolean | Controls open/close state   |
| `title`       | String  | Optional modal title        |
| `confirmText` | String  | Text for confirm button     |
| `cancelText`  | String  | Text for cancel button      |
| `showActions` | Boolean | Show or hide action buttons |

---

## ✅ 3. Events You Can Listen To

| Event               | When It Triggers            |
| ------------------- | --------------------------- |
| `@confirm`          | User clicked Confirm button |
| `update:modelValue` | Closes modal (`false`)      |

---

## ✅ 4. Use Case 1 – Simple Confirmation Dialog

```vue
<template>
  <button @click="show = true">Delete Board</button>

  <Modal
    v-model="show"
    title="Delete Board?"
    confirmText="Yes, Delete"
    cancelText="Cancel"
    @confirm="deleteBoard"
  >
    <p>
      Are you sure you want to delete this board? This action cannot be undone.
    </p>
  </Modal>
</template>

<script setup>
import { ref } from "vue"
import Modal from "./Modal.vue"

const show = ref(false)

const deleteBoard = () => {
  console.log("Board deleted")
  show.value = false
}
</script>
```

---

## ✅ 5. Use Case 2 – Form Inside Modal (Create Board)

```vue
<template>
  <button @click="show = true">+ Create Board</button>

  <Modal
    v-model="show"
    title="Create New Board"
    confirmText="Create"
    cancelText="Cancel"
    @confirm="createBoard"
  >
    <input
      v-model="boardName"
      type="text"
      placeholder="Board Name"
      class="w-full border p-2 rounded"
    />
  </Modal>
</template>

<script setup>
import { ref } from "vue"
import axiosClient from "../axios"
import Modal from "./Modal.vue"

const show = ref(false)
const boardName = ref("")

const createBoard = async () => {
  await axiosClient.post("/api/boards", { name: boardName.value })
  show.value = false
}
</script>
```

---

## ✅ 6. Use Case 3 – Message Only (Info Popup)

```vue
<template>
  <button @click="show = true">Show Info</button>

  <Modal v-model="show" title="Notice" :showActions="false">
    <p>Your changes have been saved successfully.</p>
  </Modal>
</template>

<script setup>
import { ref } from "vue"
import Modal from "./Modal.vue"

const show = ref(false)
</script>
```

---

## ✅ 7. File Structure Recommendation

```
src/
 └─ components/
      ├─ Modal.vue
      ├─ ModalGuide.md   ← 📘 Documentation file
```

---

### ✅ Done!
