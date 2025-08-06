<template>
  <div class="max-w-5xl mx-auto p-8 bg-white rounded-xl shadow-lg">
    <h2 class="text-2xl font-semibold text-gray-800 mb-6">
      {{ isEditing ? "Edit Task" : "Add New Task" }}
    </h2>

    <form class="space-y-6" @submit.prevent="handleSubmit">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Task Title</label
        >
        <input
          v-model="form.title"
          type="text"
          required
          placeholder="Enter task title"
          class="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Task Description</label
        >
        <textarea
          v-model="form.description"
          rows="4"
          placeholder="Enter task description"
          class="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Status</label
        >
        <select
          v-model="form.status"
          class="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>

      <button
        :disabled="isLoading"
        type="submit"
        class="bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700 transition shadow-md"
      >
        {{
          isLoading
            ? isEditing
              ? "Updating..."
              : "Adding..."
            : isEditing
              ? "Update Task"
              : "Add Task"
        }}
      </button>

      <!-- Error Message -->
      <div v-if="errorMessage" class="text-red-600 mt-4">
        {{ errorMessage }}
      </div>

      <!-- success Message -->
      <div v-if="successMessage" class="text-green-600 mt-4">
        {{ successMessage }}
      </div>
    </form>
  </div>
</template>

<script setup>
// No logic here, UI only
import { reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
const route = useRoute();
const router = useRouter();
const props = defineProps({
  taskData: Object, //for editing
});

const isEditing = ref(!!route.query.id);

const successMessage = ref("");
const errorMessage = ref("");
const isLoading = ref(false);

//filled up the old value
const form = reactive({
  title: route.query.title || "",
  status: route.query.status || "",
  description: route.query.description || "",
});

const handleSubmit = async () => {
  isLoading.value = true;
  try {
    //choose action based on whether editing or ading new task
    const actionType = isEditing.value ? "updateTask" : "create";

    //prepared payload,if updating,include task id from route.query.id
    const payload = {
      action: actionType,
      title: form.title,
      status: form.status,
      description: form.description,
    };
    if (isEditing.value) {
      payload.id = route.query.id;
    }
    //send to backend
    const res = await fetch("/api", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (data.success) {
      successMessage.value = data.message;
      setTimeout(() => {
        successMessage.value = "";
      }, 2000);
      if (!isEditing.value) {
        form.title = "";
        form.status = "";
        form.description = "";
      }
      router.push("/userdashboard");
    }
  } catch (err) {
    errorMessage.value = err.message;
    setTimeout(() => {
      errorMessage.value = "";
    }, 2000);
  }
};
</script>
