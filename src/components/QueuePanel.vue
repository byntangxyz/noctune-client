<template>
  <div v-if="show" class="fixed inset-0 z-[70]">
    <div class="absolute inset-0 bg-black/30" @click="$emit('close')" />
    <div class="absolute right-0 top-0 bottom-0 w-80 bg-noctune-cream border-l-4 border-black shadow-[-4px_0_0_0_#000] p-4 overflow-y-auto flex flex-col">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-black text-lg text-black">UP NEXT</h3>
        <button @click="$emit('close')" class="text-gray-500 hover:text-black text-2xl leading-none">&times;</button>
      </div>

      <div v-if="!queue.length" class="flex-1 flex items-center justify-center text-gray-500 text-center py-8">
        <div>
          <svg class="w-16 h-16 mx-auto mb-3 text-gray-300" fill="currentColor" viewBox="0 0 24 24"><path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/></svg>
          <p>Queue is empty</p>
        </div>
      </div>

      <div v-else class="space-y-1">
        <div v-for="(track, i) in queue" :key="track._id + '-' + i"
          @click="jumpTo(i)"
          class="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors"
          :class="i === currentIndex ? 'bg-noctune-teal/20 border border-noctune-teal' : 'border border-transparent'"
        >
          <span class="text-sm text-gray-500 w-6 text-center font-mono">{{ i + 1 }}</span>
          <div class="w-10 h-10 rounded-lg overflow-hidden bg-gray-300 border border-black flex-shrink-0">
            <img v-if="track.coverUrl" :src="formatUrl(track.coverUrl)" class="w-full h-full object-cover" loading="lazy" @error="onImgError" />
          </div>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-medium text-black truncate" :class="i === currentIndex ? 'text-noctune-teal' : ''">{{ track.title }}</p>
            <p class="text-xs text-gray-500 truncate">{{ track.artist }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePlayerStore } from '../stores/playerStore.js'
import { useQueueStore } from '../stores/queueStore.js'
import { formatUrl } from '../lib/utils.js'

defineProps({ show: Boolean })
const emit = defineEmits(['close'])

const playerStore = usePlayerStore()
const queueStore = useQueueStore()

const queue = computed(() => queueStore.queue)
const currentIndex = computed(() => queueStore.currentIndex)

function jumpTo(index) {
  const track = queue.value[index]
  if (!track) return
  queueStore.currentIndex = index
  playerStore.setTrack(track)
  playerStore.play()
  emit('close')
}

function onImgError(e) {
  e.target.style.display = 'none'
}
</script>
