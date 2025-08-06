<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h1 class="text-2xl font-bold text-center mb-6">Register</h1>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <!-- Name -->
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700"
            >Name</label
          >
          <input
            v-model="form.name"
            type="text"
            id="name"
            required
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <!-- Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700"
            >Email</label
          >
          <input
            v-model="form.email"
            type="email"
            id="email"
            required
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <!-- Password -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700"
            >Password</label
          >
          <input
            v-model="form.password"
            type="password"
            id="password"
            required
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <!-- Role (Dropdown) -->
        <div>
          <label for="role" class="block text-sm font-medium text-gray-700"
            >Role</label
          >
          <select
            v-model="form.role"
            id="role"
            required
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="" disabled>Select a role</option>
            <option value="user">User</option>
            <!-- <option value="admin">Admin</option> -->
          </select>
        </div>

        <!-- Submit Button -->
        <button
          :disabled="isLoading"
          type="submit"
          class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {{ isLoading ? "Registering..." : "Registered" }}
        </button>

        <p class="text-center mt-4">
          Already have an account?
          <router-link to="/Login" class="text-blue-600 hover:underline"
            >Login</router-link
          >
        </p>
        <!-- Success Message -->
        <div v-if="successMessage" class="text-green-600 mt-4">
          {{ successMessage }}
        </div>

        <!-- Error Message -->
        <div v-if="errorMessage" class="text-red-600 mt-4">
          {{ errorMessage }}
        </div>
      </form>
    </div>
  </div>
</template>
<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";
const successMessage = ref("");
const errorMessage = ref("");
const isLoading = ref(false);

const form = {
  name: "",
  email: "",
  password: "",
  role: "",
};

async function handleRegister() {
  isLoading.value = true;
  try {
    const res = await fetch("/api", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "register",
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      }),
    });

    const data = await res.json();
    if (data.success) {
      successMessage.value = data.message;
      setTimeout(() => {
        successMessage.value = "";
      }, 2000);
      form.name = "";
      form.email = "";
      form.password = "";
      form.role = "";
    } else {
      errorMessage.value = data.message;
      setTimeout(() => {
        errorMessage.value = "";
      }, 2000);
    }
  } catch (err) {
    errorMessage.value = "network error" + err.message;
    setTimeout(() => {
      errorMessage.value = "";
    }, 2000);
  } finally {
    isLoading.value = false;
  }
}
</script>
