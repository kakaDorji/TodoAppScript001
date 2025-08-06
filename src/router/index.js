import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../views/Dashboard.vue";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import { useAuthStore } from "../store/auth";
import UserDashboard from "../views/UserDashboard.vue";
import TodoForm from "../components/TodoForm.vue";

const routes = [
   {
    path: "/",
    name: "Register",
    component: Register,
  },
  {
    path: "/userdashboard",
    name: "Dashboard",
    component: Dashboard,
    meta: {
      requiresAuth: true,
    },
    
  }
    
  ,
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
    {
    path: "/addTask",
    name: "Task",
    component: TodoForm,
  },
 
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});
router.beforeEach(async(to, from, next) => {
    const authStore=useAuthStore();
   authStore.initialize();//restore user from localstorage
  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    next("/login");//redirect to login page if not login
  } else {
    next();
  }
});

export default router;
