<template>
  <div class="blog-edit-view">
    <div class="header-section mb-4">
      <h2>{{ isEdit ? 'Edit Blog' : 'New Blog Post' }}</h2>
      <button class="btn-primary" @click="save" :disabled="saving">
        {{ saving ? 'Saving...' : 'Save Post' }}
      </button>
    </div>

    <div class="glass-card">
      <div class="form-group mb-3">
        <label>Title</label>
        <input v-model="form.title" placeholder="Post title" />
      </div>

      <div class="form-group mb-3">
        <label>Thumbnail Image</label>
        <div class="upload-area">
          <input type="file" @change="handleFileUpload" accept="image/*" />
          <p v-if="uploading" class="text-info mt-1">Uploading image...</p>
          <img v-if="form.thumbnail" :src="form.thumbnail" class="preview-img mt-2" />
        </div>
      </div>

      <div class="form-group">
        <label>Content</label>
        <textarea v-model="form.content" rows="10" placeholder="Write your post content here..."></textarea>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { blogApi, Blog } from '../api/blog'

const router = useRouter()
const route = useRoute()

const isEdit = computed(() => !!route.params.id)
const saving = ref(false)
const uploading = ref(false)

const form = reactive<Blog>({
  title: '',
  content: '',
  thumbnail: ''
})

onMounted(async () => {
  if (isEdit.value) {
    const id = Number(route.params.id)
    try {
      const res = await blogApi.getOne(id)
      if (res.success) {
        Object.assign(form, res.data)
      }
    } catch (err) {
      alert('Failed to load blog')
    }
  }
})

const handleFileUpload = async (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return

  uploading.value = true
  try {
    const res = await blogApi.uploadThumbnail(file)
    if (res.success) {
      form.thumbnail = res.data.url
    }
  } catch (err) {
    alert('Upload failed')
  } finally {
    uploading.value = false
  }
}

const save = async () => {
  if (!form.title || !form.content) {
    alert('Title and content are required')
    return
  }

  saving.value = true
  try {
    const res = isEdit.value 
      ? await blogApi.update(Number(route.params.id), form)
      : await blogApi.create(form)
    
    if (res.success) {
      router.push('/')
    }
  } catch (err) {
    alert('Save failed')
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.preview-img { width: 200px; height: auto; border-radius: 8px; display: block; }
.text-info { color: #60a5fa; }
label { display: block; margin-bottom: 0.5rem; color: var(--text-muted); }
</style>
