<template>
  <div class="p-8">
    <div v-if="loading" class="animate-pulse space-y-6">
      <div class="flex items-center gap-6">
        <div class="w-32 h-32 rounded-full bg-gray-300 border-4 border-black" />
        <div class="space-y-3">
          <div class="h-6 bg-gray-200 rounded w-24" />
          <div class="h-10 bg-gray-200 rounded w-48" />
          <div class="h-4 bg-gray-200 rounded w-32" />
        </div>
      </div>
      <div class="space-y-3">
        <div v-for="i in 4" :key="i" class="h-14 bg-gray-200 rounded-lg" />
      </div>
    </div>
    <template v-else>
      <div class="flex items-center gap-6 mb-8">
        <div class="w-32 h-32 rounded-full overflow-hidden border-4 border-black bg-noctune-yellow flex-shrink-0">
          <div class="w-full h-full flex items-center justify-center">
            <svg class="w-16 h-16 text-black/30" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          </div>
        </div>
        <div>
          <span class="text-xs font-bold text-gray-500 tracking-wider">ARTIST</span>
          <h1 class="text-4xl font-black text-black">{{ artistName }}</h1>
          <p class="text-gray-500 mt-1">{{ tracks.length }} tracks</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl border-4 border-black overflow-hidden">
        <div class="bg-noctune-teal px-6 py-3 flex items-center text-black font-bold border-b-4 border-black">
          <span class="w-12 text-center">#</span>
          <span class="flex-1">TITLE</span>
          <span class="w-48 text-center">ALBUM</span>
          <span class="w-12 text-center"></span>
        </div>
        <div class="divide-y divide-gray-200">
          <div v-for="(track, index) in tracks" :key="track._id"
            @click="playTrack(index)"
            class="px-6 py-3 flex items-center hover:bg-gray-50 transition-colors cursor-pointer"
            :class="isCurrentTrack(track) ? 'bg-noctune-teal/10' : ''"
          >
            <span class="w-12 text-center text-sm text-gray-500">
              <svg v-if="isCurrentTrack(track) && playerStore.isPlaying" class="w-4 h-4 text-noctune-teal mx-auto" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
              <span v-else>{{ index + 1 }}</span>
            </span>
            <div class="flex-1 flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg overflow-hidden bg-gray-300 border border-black flex-shrink-0">
                <img v-if="track.coverUrl" :src="formatUrl(track.coverUrl)" class="w-full h-full object-cover" loading="lazy" @error="onImgError" />
              </div>
              <span class="font-medium text-sm truncate text-black">{{ track.title }}</span>
            </div>
            <span class="w-48 text-center text-gray-600 text-sm truncate">{{ track.album || '-' }}</span>
            <button @click.stop="toggleLike(track)" class="w-12 flex justify-center transition-colors">
              <svg class="w-5 h-5" :class="isLiked(track) ? 'fill-red-400 text-red-400' : 'text-gray-400 hover:text-red-400'" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
            </button>
          </div>
          <div v-if="!tracks.length" class="p-8 text-center text-gray-500">No tracks found for this artist</div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { usePlayerStore } from '../stores/playerStore.js'
import { useQueueStore } from '../stores/queueStore.js'
import { useAuthStore } from '../stores/authStore.js'
import api from '../lib/api.js'
import { formatUrl } from '../lib/utils.js'
import { useAuthGate } from '../composables/useAuthGate.js'

const route = useRoute()
const playerStore = usePlayerStore()
const queueStore = useQueueStore()
const authStore = useAuthStore()
const { requireAuth } = useAuthGate()

const tracks = ref([])
const loading = ref(true)

const artistName = computed(() => decodeURIComponent(route.params.name))

function isCurrentTrack(track) {
  return playerStore.currentTrack?._id === track._id
}

function isLiked(track) {
  return authStore.likedTrackIds?.has(track._id)
}

function playTrack(index) {
  if (!tracks.value.length) return
  const track = tracks.value[index]
  if (isCurrentTrack(track)) {
    playerStore.togglePlay()
    return
  }
  queueStore.setQueue(tracks.value, index)
  playerStore.setTrack(track)
  playerStore.play()
}

function toggleLike(track) {
  requireAuth({
    redirectTo: '/login',
    onAuthenticated: () => authStore.toggleLike(track._id)
  })
}

function onImgError(e) {
  e.target.style.display = 'none'
}

onMounted(async () => {
  try {
    const { data } = await api.get(`/tracks?artist=${encodeURIComponent(artistName.value)}`)
    if (data.success) tracks.value = data.data
  } catch {
    // ignore
  } finally {
    loading.value = false
  }
})
</script>
