<template>
  <nav class="fixed bottom-0 left-0 right-0 bg-noctune-cream border-t-4 border-black z-30 md:hidden" :class="{ 'pb-0': !hasPlayer }">
    <div class="flex items-center justify-around py-2">
      <router-link to="/home"
        class="flex flex-col items-center gap-0.5 px-3 py-1"
        :class="isActive('/home') ? 'text-noctune-teal' : 'text-gray-600'">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
        <span class="text-[10px] font-bold">HOME</span>
      </router-link>

      <router-link to="/library"
        class="flex flex-col items-center gap-0.5 px-3 py-1"
        :class="isActive('/library') ? 'text-noctune-teal' : 'text-gray-600'">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-3 2H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
        <span class="text-[10px] font-bold">LIBRARY</span>
      </router-link>

      <router-link to="/playlist"
        class="flex flex-col items-center gap-0.5 px-3 py-1"
        :class="isActive('/playlist') || isActivePrefix('/playlist/') ? 'text-noctune-teal' : 'text-gray-600'">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M3 10h11v2H3v-2zm0-4h11v2H3V6zm0 8h7v2H3v-2zm13-1v8l6-4-6-4z"/></svg>
        <span class="text-[10px] font-bold">PLAYLIST</span>
      </router-link>

      <button @click="goToProfile"
        class="flex flex-col items-center gap-0.5 px-3 py-1"
        :class="isActive('/profile') ? 'text-noctune-teal' : 'text-gray-600'">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        <span class="text-[10px] font-bold">PROFILE</span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore.js'
import { useAuthGate } from '../composables/useAuthGate.js'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const { requireAuth } = useAuthGate()

const isActive = (path) => route.path === path
const isActivePrefix = (prefix) => route.path.startsWith(prefix)

function goToProfile() {
  requireAuth({
    redirectTo: '/login',
    onAuthenticated: () => router.push('/profile')
  })
}
</script>
