<template>
  <div
    class="max-w-4xl mx-auto p-8 bg-white rounded-xl shadow-lg min-h-screen mt-6"
  >
    <div class="flex items-center justify-between">
      <h1 class="text-4xl font-bold text-gray-900 mb-10">User Dashboard</h1>
      <button
        @click="handleLogout"
        class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-semibold shadow-md"
      >
        Logout
      </button>
    </div>

    <section class="mb-6">
      <TodoList @updateTasks="handleTaskUpdate" />
    </section>
  </div>
</template>

<script setup>
// This is static UI, you can add logic later
import { useAuthStore } from "../store/auth";
import { useRouter } from "vue-router";
import TodoList from "../components/TodoList.vue";
const router = useRouter();
const authStore = useAuthStore();
const userTasks = ref([]);
const handleLogout = () => {
  authStore.logout();
  router.push({ name: "Login" });
};
const handleTaskUpdate = () => {
  userTasks.value = tasks;
};
</script>
