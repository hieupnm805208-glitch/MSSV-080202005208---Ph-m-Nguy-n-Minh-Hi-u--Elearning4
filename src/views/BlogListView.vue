<template>
  <div class="blog-list-view">
    <div class="header-section mb-4">
      <h2>Blog Management</h2>
      <router-link to="/blog/new" class="btn-primary" v-if="auth.isAuthenticated">
        + Create Post
      </router-link>
    </div>

    <!-- Filters -->
    <div class="glass-card mb-4 filter-bar">
      <div class="search-input">
        <input v-model="searchQuery" placeholder="Search blogs by title..." @input="handleSearch" />
      </div>
      <div class="sort-select">
        <select v-model="sortBy" @change="handleSort">
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="az">Title A-Z</option>
        </select>
      </div>
    </div>

    <!-- List -->
    <div v-if="loading" class="text-center py-5">
      <p>Loading blogs...</p>
    </div>
    
    <div v-else class="blog-grid">
      <div v-for="blog in blogs" :key="blog.id" class="glass-card blog-item">
        <div class="blog-thumb" :style="{ backgroundImage: `url(${blog.thumbnail || 'https://via.placeholder.com/300x200'})` }"></div>
        <div class="blog-content">
          <h3>{{ blog.title }}</h3>
          <p class="text-muted">{{ blog.content.substring(0, 100) }}...</p>
          <div class="blog-meta mt-3">
            <span>{{ new Date(blog.created_at || Date.now()).toLocaleDateString() }}</span>
            <div class="actions" v-if="auth.isAuthenticated">
              <router-link :to="`/blog/edit/${blog.id}`" class="text-primary mr-2">Edit</router-link>
              <button class="text-danger" @click="handleDelete(blog.id!)">Delete</button>
            </div>
          </div>
        </div>
      </div>
      
      <div v-if="blogs.length === 0" class="glass-card w-100 text-center py-4">
        <p>No blog posts found.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../store/auth'
import { blogApi, Blog } from '../api/blog'

const auth = useAuthStore()
const blogs = ref<Blog[]>([])
const loading = ref(false)
const searchQuery = ref('')
const sortBy = ref('newest')

const fetchBlogs = async () => {
  loading.value = true
  try {
    const res = await blogApi.getAll({ 
      q: searchQuery.value,
      sort: sortBy.value 
    })
    if (res.success) {
      blogs.value = res.data
    }
  } catch (err) {
    console.error('Fetch blogs failed:', err)
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  // Debounce could be added here
  fetchBlogs()
}

const handleSort = () => {
  fetchBlogs()
}

const handleDelete = async (id: number) => {
  if (confirm('Are you sure you want to delete this post?')) {
    try {
      await blogApi.delete(id)
      fetchBlogs()
    } catch (err) {
      alert('Delete failed')
    }
  }
}

onMounted(fetchBlogs)
</script>

<style scoped>
.header-section { display: flex; justify-content: space-between; align-items: center; }
.filter-bar { display: flex; gap: 1rem; }
.search-input { flex: 1; }
.sort-select select { 
  background: var(--glass); border: 1px solid var(--glass-border); color: white; padding: 0.75rem; border-radius: 6px;
}
.blog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
.blog-thumb { height: 200px; background-size: cover; background-position: center; border-radius: 8px 8px 0 0; margin: -1.5rem -1.5rem 1rem -1.5rem; }
.blog-meta { display: flex; justify-content: space-between; font-size: 0.875rem; }
.text-primary { color: var(--primary); text-decoration: none; font-weight: 600; }
.text-danger { background: none; border: none; color: #f87171; cursor: pointer; font-weight: 600; }
.mr-2 { margin-right: 1rem; }
.w-100 { grid-column: 1 / -1; }
</style>
