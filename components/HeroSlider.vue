<template>
  <div class="relative w-full h-screen overflow-hidden">
    <!-- Slider Container -->
    <div class="relative w-full h-full">
      <div
        v-for="(slide, index) in slides"
        :key="index"
        :class="[
          'absolute inset-0 transition-opacity duration-1000 ease-in-out',
          currentSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
        ]"
      >
        <div 
          class="absolute inset-0 bg-cover bg-center bg-no-repeat"
          :style="`background-image: url('${slide.image}')`"
        >
          <div class="absolute inset-0 bg-gradient-to-br from-dark-orange/80 via-light-orange/80 to-orange-accent/80"></div>
        </div>
      </div>
    </div>

    <!-- Content Overlay -->
    <div class="absolute inset-0 z-20 flex items-center justify-center">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Transition
          :enter-active-class="'transition-all duration-700 ease-out'"
          :enter-from-class="'opacity-0 translate-y-8'"
          :enter-to-class="'opacity-100 translate-y-0'"
          :leave-active-class="'transition-all duration-300 ease-in'"
          :leave-from-class="'opacity-100 translate-y-0'"
          :leave-to-class="'opacity-0 -translate-y-8'"
        >
          <div :key="currentSlide">
            <h1 class="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              {{ slides[currentSlide].title }}
              <span v-if="slides[currentSlide].subtitle" class="block text-3xl md:text-5xl mt-4 font-light">
                {{ slides[currentSlide].subtitle }}
              </span>
            </h1>
            <p class="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              {{ slides[currentSlide].description }}
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <NuxtLink
                to="/about"
                class="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white hover:text-dark-orange transition-all duration-300"
              >
                Learn More
              </NuxtLink>
            </div>
          </div>
        </Transition>
      </div>
    </div>

    <!-- Decorative Elements -->
    <div class="absolute inset-0 z-10 pointer-events-none">
      <div class="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float" style="animation-delay: 1s;"></div>
    </div>

    <!-- Navigation Arrows -->
    <button
      @click="previousSlide"
      class="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
      aria-label="Previous slide"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>
    <button
      @click="nextSlide"
      class="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
      aria-label="Next slide"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>

    <!-- Slide Indicators -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
      <button
        v-for="(slide, index) in slides"
        :key="index"
        @click="goToSlide(index)"
        :class="[
          'w-3 h-3 rounded-full transition-all duration-300',
          currentSlide === index 
            ? 'bg-white w-8' 
            : 'bg-white/50 hover:bg-white/75'
        ]"
        :aria-label="`Go to slide ${index + 1}`"
      ></button>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Slide {
  title: string
  subtitle?: string
  description: string
  image: string
}

const slides: Slide[] = [
  {
    title: 'The Islamic Public School',
    subtitle: 'opens the door to limitless learning!',
    description: 'Where every lesson inspires, every click empowers, and every student is prepared for a brighter, more confident future.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1920&q=80'
  },
  {
    title: 'Excellence in Education',
    subtitle: 'Combining tradition with innovation',
    description: 'Experience a holistic approach to learning that nurtures academic excellence, character development, and lifelong success.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80'
  },
  {
    title: 'Empowering Future Leaders',
    subtitle: 'Building tomorrow\'s changemakers',
    description: 'Join a community dedicated to developing critical thinking, creativity, and leadership skills in every student.',
    image: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=1920&q=80'
  },
  {
    title: 'Global Learning Community',
    subtitle: 'Connecting students worldwide',
    description: 'Be part of an inclusive educational environment that celebrates diversity and promotes global citizenship.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=80'
  },
  {
    title: 'Your Journey Starts Here',
    subtitle: 'Transform your future today',
    description: 'Take the first step towards academic excellence and personal growth with The Islamic Public School.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1920&q=80'
  }
]

const currentSlide = ref(0)
let autoplayInterval: NodeJS.Timeout | null = null

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length
  resetAutoplay()
}

const previousSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length
  resetAutoplay()
}

const goToSlide = (index: number) => {
  currentSlide.value = index
  resetAutoplay()
}

const startAutoplay = () => {
  autoplayInterval = setInterval(() => {
    nextSlide()
  }, 5000) // Change slide every 5 seconds
}

const resetAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
  }
  startAutoplay()
}

onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
  }
})
</script>

