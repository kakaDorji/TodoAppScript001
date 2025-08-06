import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    isLoggedIn: false, // track login status
  }),
  actions: {
    // Called when user logs in
    login(userData) {
      this.user = userData;
      this.isLoggedIn = true;
      localStorage.setItem("auth", JSON.stringify(userData)); // Save login info
    },

    // Called when user logs out
    logout() {
      this.user = null;
      this.isLoggedIn = false;
      localStorage.removeItem("auth"); // Clear saved login
    },

    // Restore login state from localStorage when app/router starts
    initialize() {
      const data = localStorage.getItem("auth");
      if (data) {
        this.user = JSON.parse(data);
        this.isLoggedIn = true;
      }
    },
  },
});
