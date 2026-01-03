<template>
  <footer class="bg-gradient-to-br from-dark via-gray-900 to-dark text-white mt-20 pb-24 md:pb-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        <!-- School Info -->
        <div class="lg:col-span-1">
          <h4 class="text-xl font-bold mb-4 text-light-orange">The Islamic Public School</h4>
          <p class="text-sm text-gray-300 mb-4 leading-relaxed">
            Excellence in Education. Nurturing young minds with Islamic values and modern education.
          </p>
          <div class="flex space-x-3 mt-4">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 bg-dark-orange rounded-lg flex items-center justify-center hover:bg-light-orange transition-all duration-300 transform hover:scale-110 text-white font-bold shadow-lg"
              :aria-label="social.name"
            >
              {{ social.icon }}
            </a>
          </div>
        </div>

        <!-- Contact Us -->
        <div>
          <h4 class="text-lg font-bold mb-4 text-light-orange">Contact Us</h4>
          <ul class="space-y-3 text-sm">
            <li class="flex items-start">
              <svg class="w-5 h-5 text-light-orange mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:thesips786@gmail.com" class="text-gray-300 hover:text-light-orange transition-colors">
                thesips786@gmail.com
              </a>
            </li>
            <li class="flex items-start">
              <svg class="w-5 h-5 text-light-orange mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a :href="`https://wa.me/923244817137`" target="_blank" rel="noopener noreferrer" class="text-gray-300 hover:text-light-orange transition-colors">
                0324-4817137
              </a>
            </li>
            <li class="flex items-start">
              <svg class="w-5 h-5 text-light-orange mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span class="text-gray-300 leading-relaxed">
                Ameer Ud Deen Park Opposite Al Maraj Masjid,<br>Tajpura Scheme Lahore
              </span>
            </li>
          </ul>
        </div>

        <!-- Useful Links -->
        <div>
          <h4 class="text-lg font-bold mb-4 text-light-orange">Quick Links</h4>
          <ul class="space-y-2">
            <li v-for="link in usefulLinks" :key="link.path">
              <NuxtLink
                v-if="!link.isExternal"
                :to="link.path"
                class="text-gray-300 hover:text-light-orange transition-colors text-sm block py-1 hover:translate-x-1 transform duration-200"
              >
                {{ link.label }}
              </NuxtLink>
              <a
                v-else
                :href="link.path"
                target="_blank"
                rel="noopener noreferrer"
                class="text-gray-300 hover:text-light-orange transition-colors text-sm block py-1 hover:translate-x-1 transform duration-200"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Additional Info -->
        <div>
          <h4 class="text-lg font-bold mb-4 text-light-orange">Important</h4>
          <ul class="space-y-2 text-sm text-gray-300">
            <li class="flex items-center">
              <svg class="w-4 h-4 text-light-orange mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              Admissions Open
            </li>
            <li class="flex items-center">
              <svg class="w-4 h-4 text-light-orange mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              Quality Education
            </li>
            <li class="flex items-center">
              <svg class="w-4 h-4 text-light-orange mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              Islamic Values
            </li>
            <li class="flex items-center">
              <svg class="w-4 h-4 text-light-orange mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              Modern Facilities
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-gray-700 mt-8 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 gap-4">
          <p class="text-sm text-gray-400 text-center md:text-left">
            &copy; {{ new Date().getFullYear() }} The Islamic Public School. All rights reserved.
          </p>
          <p class="text-sm text-gray-400 text-center md:text-right pr-0 md:pr-20">
            Developed by 
            <a 
              href="https://zubairdeveloper.tech/" 
              target="_blank" 
              rel="noopener noreferrer"
              class="text-light-orange hover:text-orange-accent font-semibold transition-colors duration-200 hover:underline"
            >
              ZJ Developer
            </a>
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const usefulLinks = [
  { label: 'About Us', path: '/about' },
  { label: 'Activities', path: '/activities' },
  { label: 'Teachers', path: '/teachers' },
  { label: 'Support', path: '/support' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Contact', path: '/contact' }
]

const socialLinks = [
  { name: 'Facebook', icon: 'f', url: '#' },
  { name: 'LinkedIn', icon: 'in', url: '#' },
  { name: 'YouTube', icon: '▶', url: '#' },
  { name: 'Instagram', icon: '📷', url: '#' },
  { name: 'Pinterest', icon: 'P', url: '#' }
]
</script>

