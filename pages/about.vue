<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-dark-orange via-light-orange to-orange-accent text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-5xl md:text-6xl font-bold mb-6 animate-slide-up">About Us</h1>
        <p class="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto animate-fade-in">
          Learn about our mission, vision, and commitment to excellence in education
        </p>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="section-padding bg-white">
      <div class="max-w-7xl mx-auto">
        <div class="grid md:grid-cols-2 gap-12 mb-16">
          <div class="animate-slide-in-left">
            <div class="bg-gradient-primary p-8 rounded-2xl text-white">
              <h2 class="text-3xl font-bold mb-6 flex items-center">
                <span class="mr-3">🎯</span> Our Mission
              </h2>
              <p class="text-lg leading-relaxed">{{ missionVision.mission }}</p>
            </div>
          </div>

          <div class="animate-slide-in-right">
            <div class="bg-dark p-8 rounded-2xl text-white">
              <h2 class="text-3xl font-bold mb-6 flex items-center">
                <span class="mr-3">🌟</span> Our Vision
              </h2>
              <p class="text-lg leading-relaxed">{{ missionVision.vision }}</p>
            </div>
          </div>
        </div>

        <!-- Values -->
        <div class="animate-fade-in">
          <h2 class="text-4xl font-bold text-center mb-12">Our Values</h2>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              v-for="(value, index) in missionVision.values"
              :key="index"
              class="bg-off-white p-6 rounded-xl text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              :style="`animation-delay: ${index * 0.1}s`"
            >
              <h3 class="text-lg font-semibold text-dark-orange">{{ value }}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- History -->
    <section class="section-padding bg-off-white">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-4xl font-bold text-center mb-12 animate-fade-in">Our History</h2>
        <div class="relative">
          <div class="absolute left-8 top-0 bottom-0 w-1 bg-gradient-primary hidden md:block"></div>
          <div class="space-y-8">
            <div
              v-for="(milestone, index) in historyMilestones"
              :key="index"
              class="relative pl-16 md:pl-24 animate-slide-in-left"
              :style="`animation-delay: ${index * 0.2}s`"
            >
              <div class="absolute left-0 top-0 w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-lg hidden md:flex">
                {{ milestone.year }}
              </div>
              <div class="bg-white p-6 rounded-xl shadow-lg">
                <div class="flex items-center mb-2 md:hidden">
                  <span class="text-2xl font-bold text-dark-orange mr-3">{{ milestone.year }}</span>
                </div>
                <h3 class="text-2xl font-bold text-dark mb-2">{{ milestone.event }}</h3>
                <p class="text-gray-600">{{ milestone.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- What We Offer -->
    <section class="section-padding bg-white">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-4xl font-bold text-center mb-12 animate-fade-in">What We Offer</h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(offer, index) in whatWeOffer"
            :key="index"
            class="bg-gradient-to-br from-off-white to-white p-8 rounded-2xl border border-orange-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-scale-in"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <div class="text-5xl mb-4">{{ offer.icon }}</div>
            <h3 class="text-xl font-bold text-dark mb-3">{{ offer.title }}</h3>
            <p class="text-gray-600">{{ offer.description }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { missionVision, historyMilestones, whatWeOffer } from '~/data/about'

useHead({
  title: 'About Us - The Islamic Public School',
  meta: [
    { name: 'description', content: 'Learn about The Islamic Public School - our mission, vision, values, and history' }
  ]
})
</script>

