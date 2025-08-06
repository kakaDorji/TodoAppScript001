<template>
  <section class="mb-8">
    <div v-if="errorMessage" class="text-red-600 mt-4">
      {{ errorMessage }}
    </div>
    <div v-if="successMessage" class="text-green-600 mt-4">
      {{ successMessage }}
    </div>
    <h2 class="text-2xl font-semibold text-gray-700 mb-5">Manage Tasks</h2>
    <table class="w-full table-auto border-collapse border border-gray-300">
      <thead>
        <tr class="bg-gray-100">
          <th class="border border-gray-300 px-4 py-2 text-left">Task Title</th>
          <th class="border border-gray-300 px-4 py-2 text-left">
            Description
          </th>
          <th class="border border-gray-300 px-4 py-2 text-left">Status</th>
          <th class="border border-gray-300 px-4 py-2 text-center">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="task in tasks"
          :key="task.id"
          class="hover:bg-gray-50 cursor-pointer"
        >
          <td class="border border-gray-300 px-4 py-2">{{ task.title }}</td>
          <td class="border border-gray-300 px-4 py-2">
            {{ task.description }}
          </td>
          <td class="border border-gray-300 px-4 py-2">{{ task.status }}</td>
          <td class="border border-gray-300 px-4 py-2 text-center space-x-2">
            <button
              @click="handleEditTask(task)"
              class="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md"
            >
              Edit
            </button>
            <button
              :disabled="deletingTaskId === task.id"
              @click="deleteTask(task.id)"
              class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
            >
              {{ deletingTaskId === task.id ? "Deleting..." : "Delete" }}
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
const emit = defineEmits(["updateTasks"]);
const errorMessage = ref("");
const successMessage = ref("");
const deletingTaskId = ref(null);
const route = useRouter();
const tasks = ref([]);

const fetchTasks = async () => {
  try {
    const res = await fetch("/api", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ action: "getTasks" }),
    });

    if (!res.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await res.json();

    // Handle both response formats (array or object)
    if (Array.isArray(data)) {
      tasks.value = data;
    } else if (data.success) {
      tasks.value = data.tasks;
    } else {
      errorMessage.value = data.message || "Failed to fetch tasks";
    }
  } catch (err) {
    errorMessage.value = err.message;
    setTimeout(() => {
      errorMessage.value = "";
    }, 2000);
    console.error("Error fetching tasks:", err);
  }
};

const deleteTask = async (taskId) => {
  if (confirm("Are you sure you want to delete this task?")) {
    deletingTaskId.value = taskId;

    try {
      const res = await fetch("/api", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action: "deleteTask", id: taskId }),
      });
      const result = await res.json();
      if (result.success) {
        await fetchTasks();
        emit("updateTasks", tasks.value);
      } else {
        errorMessage.value = result.message;
        setTimeout(() => {
          errorMessage.value = "";
        }, 2000);
      }
    } catch (err) {
      errorMessage.value = "failed to delete task";
      setTimeout(() => {
        errorMessage.value = "";
      }, 2000);
    } finally {
      deletingTaskId.value = null;
    }
  }
};

const handleEditTask = (task) => {
  route.push({
    path: "/addTask",
    query: {
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status,
    },
  });
};

onMounted(async () => {
  const result = await fetchTasks();
  if (result) emit("updateTasks", tasks.value);
});
</script>
