<template>
  <div>
    <!-- Hero Section with Slider -->
    <HeroSlider />

    <!-- Our Focus Section -->
    <section class="section-padding bg-off-white">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16 animate-fade-in">
          <h2 class="text-4xl md:text-5xl font-bold text-dark mb-4">Our Focus</h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            The Islamic Public School focuses on delivering accessible, quality education to empower learners and build a better world and brighter future.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-slide-in-left">
            <div class="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center mb-6">
              <span class="text-3xl">🎯</span>
            </div>
            <h3 class="text-2xl font-bold text-dark mb-4">Mission</h3>
            <p class="text-gray-600">
              To provide high-quality, flexible, and engaging online education that nurtures academic excellence, critical thinking, and lifelong learning, empowering students to succeed in a dynamic world.
            </p>
          </div>

          <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-slide-in-right">
            <div class="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center mb-6">
              <span class="text-3xl">🌟</span>
            </div>
            <h3 class="text-2xl font-bold text-dark mb-4">Vision</h3>
            <p class="text-gray-600">
              Transforming lives through accessible quality education for better world & brighter future.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonial Carousel -->
    <TestimonialCarousel />

    <!-- Our Services Section -->
    <section class="section-padding bg-white">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16 animate-fade-in">
          <h2 class="text-4xl md:text-5xl font-bold text-dark mb-2">Our Services</h2>
          <p class="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            What We Offer
          </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(service, index) in services"
            :key="service.id"
            class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            :class="`animate-slide-up`"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <div class="w-20 h-20 bg-gradient-to-br from-dark-orange via-light-orange to-orange-accent rounded-full flex items-center justify-center mb-6 mx-auto">
              <span class="text-4xl">{{ service.icon }}</span>
            </div>
            <h3 class="text-2xl font-bold text-dark mb-4 text-center">{{ service.title }}</h3>
            <p class="text-gray-600 text-center mb-6 leading-relaxed">{{ service.description }}</p>
            <div class="text-center">
              <NuxtLink
                :to="service.link"
                class="inline-flex items-center text-dark-orange font-semibold hover:text-light-orange transition-colors duration-200 group"
              >
                Read More
                <svg 
                  class="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Activities Preview -->
    <section class="section-padding bg-gradient-to-br from-dark-orange to-light-orange text-white">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16 animate-fade-in">
          <h2 class="text-4xl md:text-5xl font-bold mb-4">School Activities</h2>
          <p class="text-xl text-white/90 max-w-2xl mx-auto">
            Engaging activities that enrich student life
          </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(activity, index) in activitiesPreview"
            :key="activity.id"
            class="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105 overflow-hidden"
            :class="`animate-scale-in`"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <div class="w-full h-32 mb-4 rounded-lg overflow-hidden">
              <img 
                :src="activity.icon" 
                :alt="activity.title"
                class="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
              />
            </div>
            <h3 class="text-xl font-bold mb-2">{{ activity.title }}</h3>
            <p class="text-white/80 text-sm">{{ activity.description }}</p>
          </div>
        </div>

        <div class="text-center mt-12">
          <NuxtLink
            to="/activities"
            class="inline-block px-8 py-4 bg-white text-dark-orange rounded-lg font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            View All Activities
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section-padding bg-dark text-white">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
          Ready to Begin Your Journey?
        </h2>
        <p class="text-xl text-gray-300 mb-8 animate-slide-up">
          Join The Islamic Public School and experience excellence in education
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
          <a
            :href="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="px-8 py-4 bg-gradient-primary text-white rounded-lg font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Enroll Now
          </a>
          <NuxtLink
            to="/contact"
            class="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white hover:text-dark transition-all duration-300"
          >
            Contact Us
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { activities } from '~/data/activities'

const activitiesPreview = activities.slice(0, 4)

const services = [
  {
    id: '1',
    title: 'Quality Education',
    description: 'We provide comprehensive, high-quality education that combines academic excellence with Islamic values, preparing students for success in both this world and the hereafter.',
    icon: '📚',
    link: '/about'
  },
  {
    id: '2',
    title: 'Islamic Values',
    description: 'Our curriculum seamlessly integrates Islamic teachings and values, fostering moral development, character building, and spiritual growth in every student.',
    icon: '🕌',
    link: '/about'
  },
  {
    id: '3',
    title: 'Modern Facilities',
    description: 'Experience state-of-the-art facilities and resources designed to enhance learning, including modern classrooms, laboratories, and technology-integrated learning environments.',
    icon: '🏫',
    link: '/support'
  }
]

// WhatsApp URL for enrollment
const whatsappNumber = '923244817137' // 0324-4817137
const enrollMessage = encodeURIComponent('Hello! I would like to enroll at The Islamic Public School.')
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${enrollMessage}`

useHead({
  title: 'Home - The Islamic Public School',
  meta: [
    { name: 'description', content: 'The Islamic Public School - Excellence in Education' }
  ]
})
</script>

