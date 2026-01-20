<template>
  <div class="app-layout">
    <nav class="main-nav glass-card">
      <div class="nav-container">
        <router-link to="/" class="brand">DevLog 2025</router-link>
        
        <div class="nav-links">
          <router-link to="/" class="nav-item">Home</router-link>
          <template v-if="auth.isAuthenticated">
            <span class="user-badge">{{ auth.user?.username }}</span>
            <button class="btn-logout" @click="handleLogout">Logout</button>
          </template>
          <router-link v-else to="/login" class="nav-item">Login</router-link>
        </div>
      </div>
    </nav>
    
    <main class="page-content">
      <router-view />
    </main>

    <footer class="text-center py-4 text-muted">
      <p>&copy; 2025 DevLog CMS. Standardized & Secure.</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from './store/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  auth.logout()
  router.push('/login')
}
</script>

<style>
/* Global Layout */
.app-layout {
  min-height: 100vh;
  padding: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
}
.main-nav {
  margin-bottom: 2rem;
  padding: 1rem 2rem;
}
.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.brand {
  font-size: 1.5rem;
  font-weight: 800;
  color: white;
  text-decoration: none;
  background: linear-gradient(135deg, var(--primary), #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}
.nav-item {
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
}
.nav-item:hover, .router-link-active {
  color: white;
}
.user-badge {
  background: var(--glass);
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
  border: 1px solid var(--glass-border);
}
.btn-logout {
  background: none;
  border: none;
  color: #f87171;
  cursor: pointer;
  font-weight: 500;
}
.page-content {
  min-height: 70vh;
}
.py-4 { padding-top: 2rem; padding-bottom: 2rem; }
.text-muted { color: var(--text-muted); }
</style>
