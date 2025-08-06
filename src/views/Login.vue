<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h1 class="text-2xl font-bold text-center mb-6">Login</h1>

      <form @submit.prevent="handleLogin" class="space-y-4">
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

        <!-- Submit Button -->
        <button
          :disabled="isLoading"
          type="submit"
          class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {{ isLoading ? "login..." : "logined" }}
        </button>

        <p class="text-center mt-4">
          Don't have an account?
          <router-link to="/" class="text-blue-600 hover:underline"
            >Register</router-link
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
import { useRouter } from "vue-router";
import { useAuthStore } from "../store/auth";
const successMessage = ref("");
const errorMessage = ref("");
const isLoading = ref(false);
const authStore = useAuthStore();
const router = useRouter();
const form = {
  email: "",
  password: "",
};

async function handleLogin() {
  isLoading.value = true;
  try {
    const res = await fetch("/api", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "login",
        email: form.email,
        password: form.password,
      }),
    });

    const data = await res.json();
    if (data.success) {
      authStore.login({
        id: data.id,
        email: data.email,
        role: data.role,
      });
      successMessage.value = data.message;
      setTimeout(() => {
        successMessage.value = "";
      }, 2000);

      form.email = "";
      form.password = "";
      if (data.role == "admin") {
        router.push("/dashboard");
      } else {
        router.push("/userDashboard");
      }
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
