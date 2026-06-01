<template>
  <div class="min-h-screen bg-noctune-cream overflow-x-hidden">
    <div v-if="!isAuthPage">
      <AppHeader class="fixed top-0 inset-x-0 z-30" />
      <div class="flex pt-[57px]">
        <Sidebar
          class="fixed left-0 top-[57px] bottom-0 w-64 border-r-4 border-black overflow-y-auto z-20 hidden lg:block"
        />
        <main
          class="flex-1 min-h-screen ml-0 lg:ml-64"
          :class="{
            'pb-[112px] md:pb-20': hasPlayer,
            'pb-[56px] md:pb-0': !hasPlayer
          }"
        >
          <router-view />
        </main>
      </div>
      <PlayerBar />
      <MobileNav />
    </div>
    <router-view v-else />
    <div class="fixed top-4 right-4 z-[100] space-y-2">
      <div
        v-for="toast in uiStore.toasts"
        :key="toast.id"
        class="px-4 py-3 rounded-lg border-2 border-black font-bold text-sm shadow-[4px_4px_0px_0px_#000] transition-all animate-slide-in"
        :class="toastClass(toast.type)"
      >
        <div class="flex items-center gap-2">
          <span>{{ toast.message }}</span>
          <button
            @click="uiStore.dismissToast(toast.id)"
            class="ml-2 opacity-60 hover:opacity-100"
          >
            &times;
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from './stores/authStore.js';
import { useUiStore } from './stores/uiStore.js';
import { usePlayerStore } from './stores/playerStore.js';
import AppHeader from './components/AppHeader.vue';
import Sidebar from './components/Sidebar.vue';
import PlayerBar from './components/PlayerBar.vue';
import MobileNav from './components/MobileNav.vue';
import { useKeyboard } from './composables/useKeyboard.js';

const route = useRoute();
const authStore = useAuthStore();
const uiStore = useUiStore();
const playerStore = usePlayerStore();

const isAuthPage = computed(() => route.meta?.guest === true)

const hasPlayer = computed(() => !!playerStore.currentTrack);

useKeyboard();

function toastClass(type) {
  return (
    {
      info: 'bg-noctune-teal text-black',
      success: 'bg-green-400 text-black',
      error: 'bg-red-400 text-white',
    }[type] || 'bg-noctune-yellow text-black'
  );
}

onMounted(async () => {
  await authStore.checkSession();
});
</script>

<style>
.animate-slide-in {
  animation: slideIn 0.3s ease-out;
}
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
