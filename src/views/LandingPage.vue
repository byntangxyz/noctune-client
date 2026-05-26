<template>
  <div class="min-h-screen bg-noctune-cream flex flex-col">
    <div class="p-8">
      <div class="flex items-start gap-8 mb-12">
        <div class="flex-1">
          <h1 class="text-5xl font-black text-black leading-tight mb-2">MUSIC<br/>THAT HITS</h1>
          <div class="inline-block bg-noctune-orange px-4 py-2 mb-4 border-b-4 border-black">
            <span class="text-4xl font-black text-black">DIFFERENT.</span>
          </div>
          <p class="text-gray-600 mb-6">You Vibe. Your sound. Only on Noctune.</p>
          <div class="flex gap-4">
            <button @click="playFirstTrack" class="bg-noctune-yellow border-2 border-black px-6 py-3 font-bold hover:bg-yellow-400 transition-colors rounded-lg">PLAY NOW</button>
            <button class="bg-gray-200 border-2 border-black px-6 py-3 font-bold hover:bg-gray-300 transition-colors rounded-lg">EXPLORE</button>
          </div>
        </div>
        <div class="w-80 h-80 rounded-2xl overflow-hidden border-4 border-black flex-shrink-0">
          <img src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop" alt="Music illustration" class="w-full h-full object-cover" />
        </div>
      </div>

      <section>
        <h2 class="text-2xl font-black text-black mb-6 flex items-center">
          TRENDING NOW
          <svg class="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
        </h2>
        <div v-if="loading" class="text-center py-12 text-gray-500">Loading tracks...</div>
        <div v-else class="grid grid-cols-4 gap-4">
          <div v-for="track in tracks" :key="track._id"
            @click="playTrack(track)"
            class="bg-white rounded-2xl border-2 border-black overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer group"
          >
            <div class="aspect-square bg-gray-300 relative overflow-hidden">
              <img v-if="track.coverUrl" :src="formatUrl(track.coverUrl)" class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <div class="w-12 h-12 bg-noctune-yellow rounded-full flex items-center justify-center border-2 border-black opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg class="w-6 h-6 ml-1 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>
            </div>
            <div class="p-3">
              <p class="text-sm font-bold text-black truncate">{{ track.title }}</p>
              <p class="text-xs text-gray-500 truncate">{{ track.artist }}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { usePlayerStore } from '../stores/playerStore.js'
import { useQueueStore } from '../stores/queueStore.js'
import api from '../lib/api.js'

const playerStore = usePlayerStore()
const queueStore = useQueueStore()

const tracks = ref([])
const loading = ref(true)

function formatUrl(url) {
  if (!url) return ''
  return url.startsWith('http') ? url : `http://localhost:3001${url}`
}

function playTrack(track) {
  const idx = tracks.value.findIndex((t) => t._id === track._id)
  queueStore.setQueue(tracks.value, idx)
  playerStore.setTrack(track)
  playerStore.play()
}

function playFirstTrack() {
  if (tracks.value.length) playTrack(tracks.value[0])
}

onMounted(async () => {
  try {
    const { data } = await api.get('/tracks')
    if (data.success) tracks.value = data.data
  } catch {
    // ignore
  } finally {
    loading.value = false
  }
})
</script>
