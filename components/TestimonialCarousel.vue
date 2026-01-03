<template>
  <section class="section-padding bg-off-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-gradient-to-br from-[#B8541F] via-dark-orange to-light-orange rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12 shadow-2xl">
        <div class="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-start">
          <!-- Left Side: Photo -->
          <div class="flex-shrink-0 w-full lg:w-auto">
            <!-- Photo Container - Square with rounded corners, no hard border -->
            <div class="rounded-xl overflow-hidden shadow-2xl w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 mx-auto lg:mx-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-1">
              <img 
                :src="testimonials[currentIndex].image" 
                :alt="testimonials[currentIndex].name"
                class="w-full h-full object-cover"
                style="object-position: center 30%;"
              />
            </div>
          </div>

          <!-- Right Side: Text Content with Navigation -->
          <div class="flex-1 text-white w-full lg:w-auto flex flex-col justify-between min-h-0">
            <Transition
              :enter-active-class="'transition-all duration-500 ease-out'"
              :enter-from-class="'opacity-0 translate-x-8'"
              :enter-to-class="'opacity-100 translate-x-0'"
              :leave-active-class="'transition-all duration-300 ease-in'"
              :leave-from-class="'opacity-100 translate-x-0'"
              :leave-to-class="'opacity-0 -translate-x-8'"
              mode="out-in"
            >
              <div :key="currentIndex" class="space-y-5 sm:space-y-6">
                <p class="text-base sm:text-lg md:text-xl leading-relaxed text-white text-justify">
                  {{ testimonials[currentIndex].message }}
                </p>
                <div class="pt-2">
                  <h3 class="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-white">
                    {{ testimonials[currentIndex].name }}
                  </h3>
                  <p class="text-lg sm:text-xl md:text-2xl text-white">
                    {{ testimonials[currentIndex].title }}
                  </p>
                </div>
              </div>
            </Transition>
            
            <!-- Navigation Arrows - Below text content -->
            <div class="flex gap-4 mt-8 lg:mt-10 justify-start">
              <button
                @click="previousTestimonial"
                class="w-12 h-12 bg-white border-2 border-dark-orange rounded-full flex items-center justify-center hover:bg-dark-orange hover:text-white transition-all duration-300 hover:scale-110 shadow-lg group flex-shrink-0"
                aria-label="Previous testimonial"
              >
                <svg class="w-6 h-6 text-dark-orange group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                @click="nextTestimonial"
                class="w-12 h-12 bg-white border-2 border-dark-orange rounded-full flex items-center justify-center hover:bg-dark-orange hover:text-white transition-all duration-300 hover:scale-110 shadow-lg group flex-shrink-0"
                aria-label="Next testimonial"
              >
                <svg class="w-6 h-6 text-dark-orange group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import directorImage from '~/assets/img/Director.jpg'
import principalImage from '~/assets/img/Principle.jpg'

interface Testimonial {
  name: string
  title: string
  message: string
  image: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Ameer Hamza',
    title: 'Managing Director',
    message: 'Education is the light that illuminates minds, kindles hearts, and transforms individuals and societies into refined humans and civilizations. By laying the foundation of SIPS, we have taken a humble step towards making our dream of transforming our youth into world leaders come true. Since its inception, SIPS has achieved unparalleled success at different academic levels. However, our focus is not only on achieving short-term educational goals, but also on building the physical, intellectual, moral, and social foundations of character in our students.',
    image: directorImage
  },
  {
    name: 'Muhammad Awais Raza',
    title: 'Principal',
    message: 'At The Islamic Public School, we are committed to creating an environment where every student can thrive. Our dedicated faculty and innovative teaching methods ensure that learning is engaging, meaningful, and transformative. We focus on developing well-rounded individuals who excel both academically and personally, preparing them to become leaders of tomorrow.',
    image: principalImage
  }
]

const currentIndex = ref(0)
let autoplayInterval: NodeJS.Timeout | null = null

const nextTestimonial = () => {
  currentIndex.value = (currentIndex.value + 1) % testimonials.length
  resetAutoplay()
}

const previousTestimonial = () => {
  currentIndex.value = (currentIndex.value - 1 + testimonials.length) % testimonials.length
  resetAutoplay()
}

const goToTestimonial = (index: number) => {
  currentIndex.value = index
  resetAutoplay()
}

const startAutoplay = () => {
  autoplayInterval = setInterval(() => {
    nextTestimonial()
  }, 6000) // Change testimonial every 6 seconds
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

