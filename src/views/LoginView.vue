<template>
  <div class="login-container">
    <div class="glass-card login-box">
      <h1 class="text-center">DevLog 2025</h1>
      <p class="text-muted text-center mb-4">Content Management System</p>
      
      <div class="form-group mb-3">
        <label>Username</label>
        <input v-model="username" placeholder="Enter username" />
      </div>
      
      <div class="form-group mb-4">
        <label>Password</label>
        <input v-model="password" type="password" placeholder="Enter password" />
      </div>
      
      <button class="btn-primary w-100" @click="handleLogin" :disabled="loading">
        {{ loading ? 'Signing in...' : 'Sign In' }}
      </button>
      
      <p v-if="error" class="error-text mt-3">{{ error }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../store/auth'
import { useRouter } from 'vue-router'
import axios from 'axios'

const auth = useAuthStore()
const router = useRouter()

const username = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  if (!username.value || !password.value) {
    error.value = 'Please fill in all fields'
    return
  }
  
  loading.value = true
  error.value = ''
  
  try {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, {
      username: username.value,
      password: password.value
    });
    
    // The response is wrapped by the interceptor
    if (res.data.success || res.status === 200) {
      const { token, user } = res.data;
      auth.setToken(token);
      auth.setUser(user);
      router.push('/');
    }
  } catch (err: any) {
    error.value = err.response?.data?.message || err.message || 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
.login-box {
  width: 100%;
  max-width: 400px;
}
.text-center { text-align: center; }
.mb-3 { margin-bottom: 0.75rem; }
.mb-4 { margin-bottom: 1.5rem; }
.mt-3 { margin-top: 1rem; }
.w-100 { width: 100%; }
.error-text { color: #f87171; font-size: 0.875rem; text-align: center; }
label { display: block; margin-bottom: 0.5rem; color: var(--text-muted); font-size: 0.875rem; }
</style>
