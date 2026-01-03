<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-dark-orange via-light-orange to-orange-accent text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-5xl md:text-6xl font-bold mb-6 animate-slide-up">Our Teachers</h1>
        <p class="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto animate-fade-in">
          Meet our dedicated and experienced faculty members
        </p>
      </div>
    </section>

    <!-- Teachers Grid -->
    <section class="section-padding bg-white">
      <div class="max-w-7xl mx-auto">
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(teacher, index) in teachers"
            :key="teacher.id"
            class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-4 overflow-hidden animate-scale-in"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <div class="relative h-64 bg-gradient-to-br from-dark-orange to-light-orange flex items-center justify-center overflow-hidden">
              <img 
                v-if="getTeacherImage(teacher)"
                :src="getTeacherImage(teacher)"
                :alt="teacher.name"
                class="w-full h-full object-cover"
                @error="handleImageError($event, teacher)"
              />
              <div v-else class="text-8xl opacity-50">{{ isFemaleTeacher(teacher) ? '👩‍🏫' : '👨‍🏫' }}</div>
            </div>
            <div class="p-6">
              <h3 class="text-2xl font-bold text-dark mb-1">{{ teacher.name }}</h3>
              <p class="text-dark-orange font-semibold mb-2">{{ teacher.position }}</p>
              <p class="text-gray-600 mb-3">{{ teacher.subject }}</p>
              <p class="text-sm text-gray-500 mb-4">{{ teacher.qualifications }} • {{ teacher.experience }}</p>
              <p class="text-gray-600 text-sm mb-4">{{ teacher.bio }}</p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="specialty in teacher.specialties.slice(0, 3)"
                  :key="specialty"
                  class="px-3 py-1 bg-orange-50 text-dark-orange rounded-full text-xs font-medium"
                >
                  {{ specialty }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section-padding bg-off-white">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-4xl font-bold mb-6 animate-fade-in">Join Our Team</h2>
        <p class="text-xl text-gray-600 mb-8 animate-slide-up">
          Are you passionate about education? We're always looking for talented educators
        </p>
        <NuxtLink
          to="/contact"
          class="inline-block px-8 py-4 bg-gradient-primary text-white rounded-lg font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
        >
          Contact Us
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { teachers } from '~/data/teachers'
import itCoordinatorImage from '~/assets/img/IT-Coordinator.jpg'
import biologyImage from '~/assets/img/Biology.jpg'
import accountingImage from '~/assets/img/Accounting.jpeg'
import chemistryImage from '~/assets/img/Chemistry.jpeg'
import computerImage from '~/assets/img/Computer.jpeg'
import englishImage from '~/assets/img/English.jpeg'
import mathImage from '~/assets/img/Math.jpeg'
import femalePlaceholder1 from '~/assets/img/1e599ceb-ce32-4588-b931-f1dd33c99b37.jpg'
import femalePlaceholder2 from '~/assets/img/8b97e421-39d2-4295-854f-d194e06a99fc.jpg'
import femalePlaceholder3 from '~/assets/img/90e3ffe4-f26b-4e6e-8ee4-c59e07baf28f.jpg'

useHead({
  title: 'Teachers - The Islamic Public School',
  meta: [
    { name: 'description', content: 'Meet the dedicated faculty members of The Islamic Public School' }
  ]
})

// Array of female placeholder images
const femalePlaceholders = [femalePlaceholder1, femalePlaceholder2, femalePlaceholder3]

const isFemaleTeacher = (teacher: any) => {
  return teacher.name.startsWith('Miss')
}

// Get a random placeholder for a female teacher based on their ID (deterministic)
const getRandomFemalePlaceholder = (teacher: any) => {
  // Use teacher ID to get a consistent but seemingly random placeholder
  const idNum = parseInt(teacher.id) || 0
  const index = idNum % femalePlaceholders.length
  return femalePlaceholders[index]
}

const getTeacherImage = (teacher: any) => {
  if (teacher.image === 'IT-Coordinator') {
    return itCoordinatorImage
  }
  if (teacher.image === 'Biology') {
    return biologyImage
  }
  if (teacher.image === 'Accounting') {
    return accountingImage
  }
  if (teacher.image === 'Chemistry') {
    return chemistryImage
  }
  if (teacher.image === 'Computer') {
    return computerImage
  }
  if (teacher.image === 'English') {
    return englishImage
  }
  if (teacher.image === 'Math') {
    return mathImage
  }
  // For female teachers with image paths that might not exist, use random placeholder
  if (teacher.image && teacher.image.startsWith('/images/teachers/') && isFemaleTeacher(teacher)) {
    return getRandomFemalePlaceholder(teacher)
  }
  // If no image and it's a female teacher, return random placeholder
  if (!teacher.image && isFemaleTeacher(teacher)) {
    return getRandomFemalePlaceholder(teacher)
  }
  return teacher.image ? `/images/teachers/${teacher.image}` : null
}

const handleImageError = (event: Event, teacher: any) => {
  if (isFemaleTeacher(teacher)) {
    const img = event.target as HTMLImageElement
    img.src = getRandomFemalePlaceholder(teacher)
  }
}
</script>

