<template>
  <div v-if="playerStore.currentTrack" class="fixed bottom-[56px] md:bottom-0 left-0 right-0 bg-noctune-dark border-t-4 border-black z-50">
    <div class="md:hidden flex items-center px-4 py-2 gap-3" @click="openPlayerModal">
      <div class="w-9 h-9 rounded-lg overflow-hidden flex-shrink-0 border border-white/20 bg-black" @click.stop="openPlayerModal">
        <img v-if="playerStore.currentTrack.coverUrl" :src="coverSrc" alt="" class="w-full h-full object-cover" loading="lazy" @error="onImgError" />
        <div v-else class="w-full h-full flex items-center justify-center">
          <svg class="w-5 h-3.5 text-white/60" viewBox="0 0 50 30"><rect x="2" y="10" width="3" height="10" fill="currentColor"/><rect x="8" y="5" width="3" height="20" fill="currentColor"/><rect x="14" y="8" width="3" height="14" fill="currentColor"/><rect x="20" y="3" width="3" height="24" fill="currentColor"/><rect x="26" y="7" width="3" height="16" fill="currentColor"/><rect x="32" y="5" width="3" height="20" fill="currentColor"/><rect x="38" y="9" width="3" height="12" fill="currentColor"/><rect x="44" y="11" width="3" height="8" fill="currentColor"/></svg>
        </div>
      </div>
      <button @click.stop="playerStore.togglePlay()" class="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform flex-shrink-0">
        <svg v-if="playerStore.isPlaying" class="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
        <svg v-else class="w-4 h-4 text-black ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </button>
      <div class="relative flex-1 flex items-center h-8" @click.stop="onSeekClick">
        <div class="w-full h-1.5 bg-gray-700 rounded cursor-pointer overflow-hidden">
          <div class="h-full bg-noctune-teal rounded transition-[width] duration-200" :style="{ width: `${(playerStore.progress / (playerStore.duration || 1)) * 100}%` }" />
        </div>
      </div>
      <button @click.stop="toggleLike" class="transition-colors flex-shrink-0">
        <svg class="w-5 h-5" :class="isLiked ? 'fill-red-400 text-red-400' : 'text-gray-400 hover:text-red-400'" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
      </button>
    </div>

    <div class="hidden md:flex items-center px-4 py-2 max-w-screen-2xl mx-auto">
      <div class="flex items-center gap-3 w-56 lg:w-80">
        <div class="w-12 h-12 bg-black rounded-lg overflow-hidden flex-shrink-0 border border-white/20 relative">
          <img v-if="playerStore.currentTrack.coverUrl" :src="coverSrc" alt="" class="w-full h-full object-cover" loading="lazy" @error="onImgError" />
          <div v-else class="w-full h-full flex items-center justify-center">
            <svg class="w-8 h-6 text-white/60" viewBox="0 0 50 30"><rect x="2" y="10" width="3" height="10" fill="currentColor"/><rect x="8" y="5" width="3" height="20" fill="currentColor"/><rect x="14" y="8" width="3" height="14" fill="currentColor"/><rect x="20" y="3" width="3" height="24" fill="currentColor"/><rect x="26" y="7" width="3" height="16" fill="currentColor"/><rect x="32" y="5" width="3" height="20" fill="currentColor"/><rect x="38" y="9" width="3" height="12" fill="currentColor"/><rect x="44" y="11" width="3" height="8" fill="currentColor"/></svg>
          </div>
          <div v-if="playerStore.isPlaying" class="absolute inset-0 flex items-end justify-center gap-[2px] pb-1">
            <span class="w-[3px] bg-noctune-teal rounded-full equalizer-bar" style="animation-delay: 0s" />
            <span class="w-[3px] bg-noctune-teal rounded-full equalizer-bar" style="animation-delay: 0.15s" />
            <span class="w-[3px] bg-noctune-teal rounded-full equalizer-bar" style="animation-delay: 0.3s" />
            <span class="w-[3px] bg-noctune-teal rounded-full equalizer-bar" style="animation-delay: 0.45s" />
          </div>
        </div>
        <div class="min-w-0 hidden lg:block">
          <p class="text-sm font-bold text-white truncate">{{ playerStore.currentTrack.title }}</p>
          <p class="text-xs text-gray-400 truncate">{{ playerStore.currentTrack.artist }}</p>
        </div>
      </div>

      <div class="flex-1 flex flex-col items-center">
        <div class="flex items-center gap-3 mb-1">
          <button @click="queueStore.toggleShuffle()" :class="['text-sm transition-colors', queueStore.shuffle ? 'text-noctune-teal' : 'text-gray-400 hover:text-white']">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>
          </button>
          <button @click="playPrev()" class="text-gray-400 hover:text-white transition-colors">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
          </button>
          <button @click="playerStore.togglePlay()" class="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform">
            <svg v-if="playerStore.isPlaying" class="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            <svg v-else class="w-5 h-5 text-black ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </button>
          <button @click="playNext()" class="text-gray-400 hover:text-white transition-colors">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
          </button>
          <button @click="queueStore.cycleRepeat()" :class="['text-sm transition-colors relative', queueStore.repeat !== 'off' ? 'text-noctune-teal' : 'text-gray-400 hover:text-white']">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>
            <span v-if="queueStore.repeat === 'one'" class="absolute -top-2 -right-2 text-[9px] font-bold">1</span>
          </button>
          <button @click="showQueuePanel = true" class="text-gray-400 hover:text-white transition-colors">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/></svg>
          </button>
        </div>
        <div class="flex items-center gap-2 w-full max-w-lg">
          <span class="text-xs text-gray-400 w-8 text-right font-mono">{{ playerStore.formattedProgress }}</span>
          <div class="relative flex-1 h-3" @mousemove="onSeekHover" @mouseleave="seekTooltipVal = null" @click="onSeekClick">
            <div v-if="seekTooltipVal !== null" class="absolute -top-6 pointer-events-none bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10"
              :style="{ left: `${(seekTooltipVal / (playerStore.duration || 1)) * 100}%`, transform: 'translateX(-50%)' }">
              {{ formatSeekTime(seekTooltipVal) }}
            </div>
            <div class="w-full h-full bg-gray-700 border border-gray-500 rounded cursor-pointer overflow-hidden">
              <div class="h-full bg-noctune-teal rounded transition-[width] duration-200" :style="{ width: `${(playerStore.progress / (playerStore.duration || 1)) * 100}%` }" />
            </div>
            <div class="absolute inset-0 flex items-center pointer-events-none">
              <div class="w-3 h-3 bg-white border-2 border-black rounded-full shadow-[1px_1px_0px_0px_#000] -ml-1.5" :style="{ marginLeft: `${(playerStore.progress / (playerStore.duration || 1)) * 100}%` }" />
            </div>
          </div>
          <span class="text-xs text-gray-400 w-8 font-mono">{{ playerStore.formattedDuration }}</span>
        </div>
      </div>

      <div class="lg:w-80 flex items-center justify-end gap-2">
        <button @click="openPlayerModal" class="text-gray-400 hover:text-white transition-colors hidden lg:block">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg>
        </button>
        <span class="text-xs text-gray-500 font-mono hidden lg:inline">{{ queuePosition }}</span>
        <button @click="toggleLike" class="transition-colors">
          <svg class="w-5 h-5" :class="isLiked ? 'fill-red-400 text-red-400' : 'text-gray-400 hover:text-red-400'" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
        </button>
        <div class="hidden lg:flex items-center gap-1">
          <svg class="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>
          <div class="relative w-16 h-2" @click="onVolumeClick">
            <div class="w-full h-full bg-gray-700 border border-gray-500 rounded cursor-pointer">
              <div class="h-full bg-white rounded" :style="{ width: `${playerStore.volume}%` }" />
            </div>
            <div class="absolute inset-0 flex items-center pointer-events-none">
              <div class="w-2.5 h-2.5 bg-white border border-black rounded-full -ml-1.25" :style="{ marginLeft: `${playerStore.volume}%` }" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <QueuePanel :show="showQueuePanel" @close="showQueuePanel = false" />
    <PlayerModal :show="showPlayerModal" @close="showPlayerModal = false" />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { usePlayerStore } from '../stores/playerStore.js'
import { useQueueStore } from '../stores/queueStore.js'
import { useAuthStore } from '../stores/authStore.js'
import { formatUrl } from '../lib/utils.js'
import { useAuthGate } from '../composables/useAuthGate.js'
import QueuePanel from './QueuePanel.vue'
import PlayerModal from './PlayerModal.vue'

const playerStore = usePlayerStore()
const queueStore = useQueueStore()
const authStore = useAuthStore()
const { requireAuth } = useAuthGate()

const isLiked = ref(false)
const seekTooltipVal = ref(null)
const showQueuePanel = ref(false)
const showPlayerModal = ref(false)

function openPlayerModal() {
  showPlayerModal.value = true
}

function formatSeekTime(seconds) {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

function onSeekHover(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  const pct = (e.clientX - rect.left) / rect.width
  seekTooltipVal.value = Math.max(0, Math.min(pct * playerStore.duration, playerStore.duration))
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

function onTrackEnd() {
  const next = queueStore.nextTrack()
  if (next) {
    playerStore.setTrack(next)
    playerStore.play()
  }
}

onMounted(() => {
  playerStore.onEnd(onTrackEnd)
})

const coverSrc = computed(() => formatUrl(playerStore.currentTrack?.coverUrl))

const queuePosition = computed(() => {
  const idx = queueStore.currentIndex
  const total = queueStore.queue.length
  if (total === 0) return ''
  return `${idx + 1}/${total}`
})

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

function toggleLike() {
  if (!playerStore.currentTrack) return
  const id = playerStore.currentTrack._id || playerStore.currentTrack.id
  requireAuth({
    redirectTo: '/login',
    onAuthenticated: () => authStore.toggleLike(id)
  })
}

function onImgError(e) {
  e.target.style.display = 'none'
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
@keyframes equalizer {
  0%, 100% { height: 4px; }
  25% { height: 14px; }
  50% { height: 8px; }
  75% { height: 18px; }
}
.equalizer-bar {
  animation: equalizer 0.8s ease-in-out infinite;
}
</style>
