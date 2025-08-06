<template>
  <div class="max-w-5xl mx-auto p-8 bg-white rounded-xl shadow-lg min-h-screen">
    <div class="flex items-center justify-between">
      <h1 class="text-4xl font-bold text-gray-900 mb-10">User Dashboard</h1>
      <button
        @click="handleLogout"
        class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-semibold shadow-md"
      >
        Logout
      </button>
    </div>

    <TodoList />
    <section>
      <button
        @click="handleClick"
        class="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition"
      >
        + Add New Task
      </button>
    </section>
  </div>
</template>

<script setup>
// No logic here, just static UI for admin dashboard
import { useAuthStore } from "../store/auth";
import { ref } from "vue";
import { useRouter } from "vue-router";

import TodoList from "../components/TodoList.vue";
const router = useRouter();
const authStore = useAuthStore();
const taskToEdit = ref(null);
const handleLogout = () => {
  authStore.logout();
  router.push({ name: "Login" });
};
const handleEditTask = (task) => {
  taskToEdit.value = task;
};

const handleClick = () => {
  router.push("/addTask");
};
</script>
