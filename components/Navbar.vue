<template>
  <nav
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      shouldShowWhiteBg ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    ]"
  >
    <div class="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20 md:h-24 py-2">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center space-x-2 sm:space-x-3 md:space-x-4 group flex-shrink-0">
          <img 
            :src="logoImage" 
            alt="The Islamic Public School Logo" 
            class="h-14 sm:h-16 md:h-20 w-auto object-contain transform transition-transform group-hover:scale-105 flex-shrink-0"
            style="image-rendering: -webkit-optimize-contrast; image-rendering: crisp-edges;"
          />
          <div class="min-w-0">
            <h1 
              :class="[
                'text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-bold transition-colors leading-tight truncate',
                shouldShowWhiteBg 
                  ? 'text-dark-orange group-hover:text-light-orange' 
                  : 'text-white group-hover:text-white/90'
              ]"
            >
              The Islamic Public School
            </h1>
            <p 
              :class="[
                'text-[10px] sm:text-xs md:text-sm font-medium transition-colors hidden xs:block',
                shouldShowWhiteBg ? 'text-gray-600' : 'text-white/90'
              ]"
            >
              Excellence in Education
            </p>
          </div>
        </NuxtLink>

        <!-- Desktop Menu -->
        <div class="hidden lg:flex items-center space-x-1 xl:space-x-2">
          <NuxtLink
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            :class="[
              'px-3 xl:px-4 py-2 rounded-lg transition-all duration-300 font-medium text-sm xl:text-base relative group whitespace-nowrap',
              shouldShowWhiteBg 
                ? 'text-gray-700 hover:text-dark-orange hover:bg-orange-50' 
                : 'text-white hover:text-white/80 hover:bg-white/10'
            ]"
            :active-class="shouldShowWhiteBg ? 'text-dark-orange' : 'text-white'"
          >
            {{ item.label }}
            <span 
            :class="[
              'absolute bottom-0 left-0 h-0.5 transition-all duration-300 group-hover:w-full',
              shouldShowWhiteBg ? 'bg-dark-orange' : 'bg-white'
            ]"
              class="w-0"
            ></span>
          </NuxtLink>
        </div>

        <!-- Mobile/Tablet Menu Button -->
        <button
          @click="toggleMobileMenu"
          :class="[
            'lg:hidden p-2 rounded-lg transition-colors ml-2',
            shouldShowWhiteBg 
              ? 'text-gray-700 hover:bg-orange-50' 
              : 'text-white hover:bg-white/10'
          ]"
          aria-label="Toggle menu"
        >
          <svg
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              v-if="!isMobileMenuOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile/Tablet Menu -->
    <Transition
      enter-active-class="transition ease-out duration-300"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="isMobileMenuOpen"
        class="lg:hidden bg-white border-t border-gray-200 shadow-xl"
      >
        <div class="px-4 py-4 space-y-2 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <NuxtLink
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            @click="closeMobileMenu"
            class="block px-4 py-3 rounded-lg text-gray-700 hover:text-dark-orange hover:bg-orange-50 transition-all duration-300 font-medium text-base"
            active-class="text-dark-orange bg-orange-50"
          >
            {{ item.label }}
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup lang="ts">
import logoImage from '~/assets/img/Logo.png'

const route = useRoute()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

// WhatsApp URL for enrollment
const whatsappNumber = '923244817137' // 0324-4817137
const enrollMessage = encodeURIComponent('Hello! I would like to enroll at The Islamic Public School.')
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${enrollMessage}`

const menuItems = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Activities', path: '/activities' },
  { label: 'Teachers', path: '/teachers' },
  { label: 'Support', path: '/support' },
  { label: 'Contact', path: '/contact' },
  { label: 'FAQs', path: '/faqs' }
]

// Check if we're on the home page
const isHomePage = computed(() => route.path === '/')

// Determine if navbar should have white background (always white on main page, always white on other pages)
const shouldShowWhiteBg = computed(() => true)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  // Navbar is always white now, but keep scroll handler for potential future use
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// Watch for route changes (navbar is always white now)
watch(() => route.path, () => {
  // Navbar state is always white, no special handling needed
})
</script>

