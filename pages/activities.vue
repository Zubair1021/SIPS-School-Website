<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-dark-orange via-light-orange to-orange-accent text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-5xl md:text-6xl font-bold mb-6 animate-slide-up">School Activities</h1>
        <p class="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto animate-fade-in">
          Engaging activities that enrich student life and promote holistic development
        </p>
      </div>
    </section>

    <!-- Activities Grid -->
    <section class="section-padding bg-white">
      <div class="max-w-7xl mx-auto">
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(activity, index) in activities"
            :key="activity.id"
            class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-4 overflow-hidden animate-scale-in"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <div class="relative h-48 bg-gradient-to-br from-dark-orange to-light-orange overflow-hidden">
              <img 
                :src="activity.icon" 
                :alt="activity.title"
                class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div class="p-6">
              <h3 class="text-2xl font-bold text-dark mb-3">{{ activity.title }}</h3>
              <p class="text-gray-600 leading-relaxed">{{ activity.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section-padding bg-gradient-to-br from-dark-orange to-light-orange text-white">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-4xl font-bold mb-6 animate-fade-in">Want to Join Our Activities?</h2>
        <p class="text-xl mb-8 animate-slide-up">Contact us to learn more about our programs</p>
        <NuxtLink
          to="/contact"
          class="inline-block px-8 py-4 bg-white text-dark-orange rounded-lg font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
        >
          Contact Us
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { activities } from '~/data/activities'

useHead({
  title: 'Activities - The Islamic Public School',
  meta: [
    { name: 'description', content: 'Explore the various activities and programs at The Islamic Public School' }
  ]
})
</script>

