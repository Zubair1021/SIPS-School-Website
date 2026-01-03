<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-dark-orange via-light-orange to-orange-accent text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-5xl md:text-6xl font-bold mb-6 animate-slide-up">Frequently Asked Questions</h1>
        <p class="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto animate-fade-in">
          Find answers to common questions about our school
        </p>
      </div>
    </section>

    <!-- FAQs Section -->
    <section class="section-padding bg-white">
      <div class="max-w-4xl mx-auto">
        <!-- Category Filter -->
        <div class="flex flex-wrap justify-center gap-3 mb-12">
          <button
            v-for="category in categories"
            :key="category"
            @click="selectedCategory = category"
            :class="[
              'px-6 py-2 rounded-full font-semibold transition-all duration-300',
              selectedCategory === category
                ? 'bg-gradient-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            ]"
          >
            {{ category.charAt(0).toUpperCase() + category.slice(1) }}
          </button>
        </div>

        <!-- FAQ Items -->
        <div class="space-y-4">
          <div
            v-for="(faq, index) in filteredFAQs"
            :key="faq.id"
            class="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 animate-fade-in"
            :style="`animation-delay: ${index * 0.05}s`"
          >
            <button
              @click="toggleFAQ(faq.id)"
              class="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-orange-50 transition-colors"
            >
              <span class="text-lg font-semibold text-dark pr-4">{{ faq.question }}</span>
              <svg
                :class="[
                  'w-6 h-6 text-dark-orange transform transition-transform flex-shrink-0',
                  openFAQs.includes(faq.id) ? 'rotate-180' : ''
                ]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <Transition
              enter-active-class="transition ease-out duration-300"
              enter-from-class="opacity-0 max-h-0"
              enter-to-class="opacity-100 max-h-96"
              leave-active-class="transition ease-in duration-200"
              leave-from-class="opacity-100 max-h-96"
              leave-to-class="opacity-0 max-h-0"
            >
              <div v-if="openFAQs.includes(faq.id)" class="px-6 pb-5">
                <p class="text-gray-600 leading-relaxed">{{ faq.answer }}</p>
              </div>
            </Transition>
          </div>
        </div>

        <!-- Still Have Questions CTA -->
        <div class="mt-16 text-center bg-gradient-to-br from-off-white to-white p-8 rounded-2xl border border-orange-100">
          <h3 class="text-2xl font-bold text-dark mb-4">Still have questions?</h3>
          <p class="text-gray-600 mb-6">We're here to help! Contact us for more information.</p>
          <NuxtLink
            to="/contact"
            class="inline-block px-8 py-4 bg-gradient-primary text-white rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Contact Us
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { faqs } from '~/data/faqs'

const selectedCategory = ref<string>('all')
const openFAQs = ref<string[]>([])

const categories = ['all', 'general', 'admission', 'academic', 'technical']

const filteredFAQs = computed(() => {
  if (selectedCategory.value === 'all') {
    return faqs
  }
  return faqs.filter(faq => faq.category === selectedCategory.value)
})

const toggleFAQ = (id: string) => {
  const index = openFAQs.value.indexOf(id)
  if (index > -1) {
    openFAQs.value.splice(index, 1)
  } else {
    openFAQs.value.push(id)
  }
}

useHead({
  title: 'FAQs - The Islamic Public School',
  meta: [
    { name: 'description', content: 'Frequently asked questions about The Islamic Public School' }
  ]
})
</script>

