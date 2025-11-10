<template>
  <TransitionRoot appear :show="modelValue" as="template">
    <Dialog as="div" @close="emitClose" class="relative z-10">
      <TransitionChild
        as="template"
        enter="duration-300 ease-out"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="duration-200 ease-in"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-black/30" />
      </TransitionChild>

      <div class="fixed inset-0 overflow-y-auto">
        <div
          class="flex min-h-full items-center justify-center p-4 text-center"
        >
          <TransitionChild
            as="template"
            enter="duration-300 ease-out"
            enter-from="opacity-0 scale-95"
            enter-to="opacity-100 scale-100"
            leave="duration-200 ease-in"
            leave-from="opacity-100 scale-100"
            leave-to="opacity-0 scale-95"
          >
            <DialogPanel
              class="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all"
            >
              <!-- Dynamic Title -->
              <DialogTitle
                v-if="title"
                class="text-lg font-medium text-gray-900"
              >
                {{ title }}
              </DialogTitle>

              <!-- Main Slot (Form or Message) -->
              <div class="mt-2">
                <slot />
              </div>

              <!-- Footer Action Buttons -->
              <div v-if="showActions" class="mt-4 flex justify-end gap-2">
                <button
                  v-if="cancelText"
                  @click="emitClose"
                  class="px-4 py-2 text-sm rounded-md bg-gray-100 hover:bg-gray-200"
                >
                  {{ cancelText }}
                </button>
                <button
                  v-if="confirmText"
                  @click="emitConfirm"
                  class="px-4 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700"
                >
                  {{ confirmText }}
                </button>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>
</template>

<script setup>
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  TransitionRoot,
  TransitionChild,
} from "@headlessui/vue"

const props = defineProps({
  modelValue: Boolean,
  title: String,
  confirmText: { type: String, default: null },
  cancelText: { type: String, default: null },
  showActions: { type: Boolean, default: true },
})

const emit = defineEmits(["update:modelValue", "confirm"])

const emitClose = () => emit("update:modelValue", false)
const emitConfirm = () => emit("confirm")
</script>
