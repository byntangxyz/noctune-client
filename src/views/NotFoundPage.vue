<template>
  <div class="min-h-screen bg-noctune-cream flex items-center justify-center p-8">
    <div class="text-center max-w-lg">
      <div class="text-9xl font-black text-noctune-teal mb-4 font-mono">404</div>
      <h1 class="text-4xl font-black text-black mb-4">PAGE NOT FOUND</h1>
      <p class="text-gray-600 mb-8 text-lg">The page you're looking for doesn't exist or has been moved.</p>
      <router-link to="/home"
        class="inline-block bg-noctune-yellow border-2 border-black px-8 py-3 font-bold rounded-lg hover:bg-yellow-400 transition-colors shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
        GO HOME
      </router-link>
    </div>
  </div>
</template>
