import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/login',
            name: 'Login',
            component: () => import('../views/LoginView.vue'),
            meta: { public: true }
        },
        {
            path: '/',
            name: 'Home',
            component: () => import('../views/BlogListView.vue'),
            meta: { public: true }
        },
        {
            path: '/blog/new',
            name: 'CreateBlog',
            component: () => import('../views/BlogEditView.vue'),
            meta: { public: false }
        },
        {
            path: '/blog/edit/:id',
            name: 'EditBlog',
            component: () => import('../views/BlogEditView.vue'),
            meta: { public: false }
        }
    ]
})

router.beforeEach((to, from, next) => {
    const auth = useAuthStore()
    if (!to.meta.public && !auth.isAuthenticated) {
        next('/login')
    } else {
        next()
    }
})

export default router
