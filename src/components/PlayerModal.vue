<template>
  <Transition name="modal">
    <div v-if="show" class="fixed inset-0 z-[60] bg-noctune-dark overflow-y-auto">
      <button @click="$emit('close')" class="fixed top-4 left-4 z-10 text-white/80 hover:text-white transition-colors">
        <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div class="h-full min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <div class="w-56 h-56 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border-4 border-white/10 mb-8 flex-shrink-0 bg-gray-900">
          <img v-if="playerStore.currentTrack?.coverUrl" :src="coverSrc" class="w-full h-full object-cover" loading="lazy" />
          <div v-else class="w-full h-full flex items-center justify-center">
            <svg class="w-32 h-20 text-white/20" viewBox="0 0 50 30"><rect x="2" y="10" width="3" height="10" fill="currentColor"/><rect x="8" y="5" width="3" height="20" fill="currentColor"/><rect x="14" y="8" width="3" height="14" fill="currentColor"/><rect x="20" y="3" width="3" height="24" fill="currentColor"/><rect x="26" y="7" width="3" height="16" fill="currentColor"/><rect x="32" y="5" width="3" height="20" fill="currentColor"/><rect x="38" y="9" width="3" height="12" fill="currentColor"/><rect x="44" y="11" width="3" height="8" fill="currentColor"/></svg>
          </div>
        </div>

        <div class="text-center mb-8 w-full max-w-sm">
          <h2 class="text-xl sm:text-2xl font-bold text-white truncate">{{ playerStore.currentTrack?.title }}</h2>
          <p class="text-sm text-gray-400 truncate mt-1">{{ playerStore.currentTrack?.artist }}</p>
        </div>

        <div class="w-full max-w-sm mb-6">
          <div class="relative h-2 mb-2" @click="onSeekClick">
            <div class="w-full h-full bg-gray-700 rounded cursor-pointer overflow-hidden">
              <div class="h-full bg-white rounded transition-[width] duration-200" :style="{ width: `${(playerStore.progress / (playerStore.duration || 1)) * 100}%` }" />
            </div>
            <div class="absolute inset-0 flex items-center pointer-events-none">
              <div class="w-3.5 h-3.5 bg-white border-2 border-black rounded-full -ml-1.75" :style="{ marginLeft: `${(playerStore.progress / (playerStore.duration || 1)) * 100}%` }" />
            </div>
          </div>
          <div class="flex justify-between text-xs text-gray-500 font-mono">
            <span>{{ playerStore.formattedProgress }}</span>
            <span>{{ playerStore.formattedDuration }}</span>
          </div>
        </div>

        <div class="flex items-center justify-center gap-5 sm:gap-7 mb-8">
          <button @click="queueStore.toggleShuffle()" :class="['transition-colors', queueStore.shuffle ? 'text-noctune-teal' : 'text-gray-400 hover:text-white']">
            <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>
          </button>
          <button @click="playPrev()" class="text-gray-400 hover:text-white transition-colors">
            <svg class="w-7 h-7 sm:w-9 sm:h-9" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
          </button>
          <button @click="playerStore.togglePlay()" class="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform">
            <svg v-if="playerStore.isPlaying" class="w-7 h-7 sm:w-8 sm:h-8 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            <svg v-else class="w-7 h-7 sm:w-8 sm:h-8 text-black ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </button>
          <button @click="playNext()" class="text-gray-400 hover:text-white transition-colors">
            <svg class="w-7 h-7 sm:w-9 sm:h-9" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
          </button>
          <button @click="queueStore.cycleRepeat()" :class="['transition-colors relative', queueStore.repeat !== 'off' ? 'text-noctune-teal' : 'text-gray-400 hover:text-white']">
            <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>
            <span v-if="queueStore.repeat === 'one'" class="absolute -top-2 -right-2 text-xs font-bold text-noctune-teal">1</span>
          </button>
        </div>

        <div class="flex items-center justify-center gap-8">
          <button @click="toggleLike" class="transition-colors">
            <svg class="w-6 h-6 sm:w-7 sm:h-7" :class="isLiked ? 'fill-red-400 text-red-400' : 'text-gray-400 hover:text-red-400'" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
          </button>
          <div class="flex items-center gap-2">
            <svg class="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>
            <div class="relative w-20 sm:w-24 h-2" @click="onVolumeClick">
              <div class="w-full h-full bg-gray-700 border border-gray-500 rounded cursor-pointer">
                <div class="h-full bg-white rounded" :style="{ width: `${playerStore.volume}%` }" />
              </div>
              <div class="absolute inset-0 flex items-center pointer-events-none">
                <div class="w-2.5 h-2.5 bg-white border border-black rounded-full -ml-1.25" :style="{ marginLeft: `${playerStore.volume}%` }" />
              </div>
            </div>
          </div>
          <button @click="showQueuePanel = true" class="text-gray-400 hover:text-white transition-colors">
            <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/></svg>
          </button>
        </div>
      </div>

      <QueuePanel :show="showQueuePanel" @close="showQueuePanel = false" />
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { usePlayerStore } from '../stores/playerStore.js'
import { useQueueStore } from '../stores/queueStore.js'
import { useAuthStore } from '../stores/authStore.js'
import { formatUrl } from '../lib/utils.js'
import { useAuthGate } from '../composables/useAuthGate.js'
import QueuePanel from './QueuePanel.vue'

defineProps<{ show: boolean }>()
const emit = defineEmits<{ close: [] }>()

const playerStore = usePlayerStore()
const queueStore = useQueueStore()
const authStore = useAuthStore()
const { requireAuth } = useAuthGate()

const isLiked = ref(false)
const showQueuePanel = ref(false)

const coverSrc = computed(() => formatUrl(playerStore.currentTrack?.coverUrl))

function playNext() {
  const next = queueStore.nextTrack()
  if (next) {
    playerStore.setTrack(next)
    playerStore.play()
  }
}

function playPrev() {
  const prev = queueStore.prevTrack()
  if (prev) {
    playerStore.setTrack(prev)
    playerStore.play()
  }
}

function onSeekClick(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  const pct = (e.clientX - rect.left) / rect.width
  const time = Math.max(0, Math.min(pct * playerStore.duration, playerStore.duration))
  playerStore.seek(time)
}

function onVolumeClick(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  const pct = (e.clientX - rect.left) / rect.width
  playerStore.setVolume(Math.round(Math.max(0, Math.min(pct * 100, 100))))
}

function toggleLike() {
  if (!playerStore.currentTrack) return
  const id = playerStore.currentTrack._id || playerStore.currentTrack.id
  requireAuth({
    redirectTo: '/login',
    onAuthenticated: () => authStore.toggleLike(id)
  })
}

watch(() => playerStore.currentTrack?._id, (id) => {
  isLiked.value = id ? authStore.likedTrackIds.has(id) : false
}, { immediate: true })

watch(() => authStore.user?.likedTracks?.length, () => {
  const id = playerStore.currentTrack?._id
  if (id) isLiked.value = authStore.likedTrackIds.has(id)
})
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}
.modal-enter-from {
  transform: translateY(100%);
  opacity: 0;
}
.modal-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
