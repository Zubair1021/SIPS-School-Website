<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-dark-orange via-light-orange to-orange-accent text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-5xl md:text-6xl font-bold mb-6 animate-slide-up">Student Support System</h1>
        <p class="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto animate-fade-in">
          Comprehensive support services to ensure student success and well-being
        </p>
      </div>
    </section>

    <!-- Support Systems -->
    <section class="section-padding bg-white">
      <div class="max-w-7xl mx-auto">
        <div class="grid md:grid-cols-2 gap-8">
          <div
            v-for="(support, index) in supportSystems"
            :key="support.id"
            class="bg-gradient-to-br from-off-white to-white p-8 rounded-2xl border border-orange-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-scale-in"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <div class="flex items-start space-x-4 mb-6">
              <div class="text-5xl">{{ support.icon }}</div>
              <div>
                <h3 class="text-2xl font-bold text-dark mb-2">{{ support.title }}</h3>
                <p class="text-gray-600 mb-4">{{ support.description }}</p>
              </div>
            </div>
            <ul class="space-y-2">
              <li
                v-for="feature in support.features"
                :key="feature"
                class="flex items-center text-gray-700"
              >
                <span class="text-dark-orange mr-2">✓</span>
                {{ feature }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Support CTA -->
    <section class="section-padding bg-gradient-to-br from-dark-orange to-light-orange text-white">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-4xl font-bold mb-6 animate-fade-in">Need Help?</h2>
        <p class="text-xl mb-8 animate-slide-up">
          Our support team is here to assist you 24/7
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
          <NuxtLink
            to="/contact"
            class="px-8 py-4 bg-white text-dark-orange rounded-lg font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Contact Support
          </NuxtLink>
          <a
            href="tel:+1234567890"
            class="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white hover:text-dark-orange transition-all duration-300"
          >
            Call Us
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { supportSystems } from '~/data/supportSystems'

useHead({
  title: 'Support System - The Islamic Public School',
  meta: [
    { name: 'description', content: 'Comprehensive student support services at The Islamic Public School' }
  ]
})
</script>

