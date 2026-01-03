<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-dark-orange via-light-orange to-orange-accent text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-5xl md:text-6xl font-bold mb-6 animate-slide-up">Contact Us</h1>
        <p class="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto animate-fade-in">
          Get in touch with us - we're here to help
        </p>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="section-padding bg-white">
      <div class="max-w-7xl mx-auto">
        <div class="grid lg:grid-cols-2 gap-12">
          <!-- Contact Form -->
          <div class="animate-slide-in-left">
            <h2 class="text-3xl font-bold text-dark mb-6">Send us a Message</h2>
            <form @submit.prevent="submitForm" class="space-y-6">
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
                  <input
                    v-model="form.name"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dark-orange focus:border-transparent"
                  />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                  <input
                    v-model="form.email"
                    type="email"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dark-orange focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Subject *</label>
                <input
                  v-model="form.subject"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dark-orange focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                <textarea
                  v-model="form.message"
                  rows="6"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dark-orange focus:border-transparent"
                ></textarea>
              </div>
              <button
                type="submit"
                class="w-full px-8 py-4 bg-gradient-primary text-white rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          <!-- Contact Info & Map -->
          <div class="space-y-8 animate-slide-in-right">
            <!-- Contact Information -->
            <div>
              <h2 class="text-3xl font-bold text-dark mb-6">Get in Touch</h2>
              <div class="space-y-6">
                <div class="flex items-start space-x-4">
                  <div class="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <span class="text-2xl">📍</span>
                  </div>
                  <div>
                    <h3 class="font-semibold text-dark mb-1">Address</h3>
                    <p class="text-gray-600">Ameer Ud Deen Park Opposite Al Maraj Masjid<br>Tajpura Scheme Lahore<br>Pakistan</p>
                  </div>
                </div>
                <div class="flex items-start space-x-4">
                  <div class="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <span class="text-2xl">📞</span>
                  </div>
                  <div>
                    <h3 class="font-semibold text-dark mb-1">Phone</h3>
                    <a href="https://wa.me/923244817137" target="_blank" rel="noopener noreferrer" class="text-gray-600 hover:text-dark-orange transition-colors">
                      0324-4817137
                    </a>
                  </div>
                </div>
                <div class="flex items-start space-x-4">
                  <div class="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <span class="text-2xl">✉️</span>
                  </div>
                  <div>
                    <h3 class="font-semibold text-dark mb-1">Email</h3>
                    <a href="mailto:thesips786@gmail.com" class="text-gray-600 hover:text-dark-orange transition-colors">
                      thesips786@gmail.com
                    </a>
                  </div>
                </div>
                <div class="flex items-start space-x-4">
                  <div class="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <span class="text-2xl">🕒</span>
                  </div>
                  <div>
                    <h3 class="font-semibold text-dark mb-1">Office Hours</h3>
                    <p class="text-gray-600">Monday - Friday: 8:00 AM - 5:00 PM<br>Saturday: 9:00 AM - 1:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Map -->
            <div>
              <h3 class="text-xl font-bold text-dark mb-4">Find Us on Map</h3>
              <div class="rounded-xl overflow-hidden shadow-lg h-64 bg-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.184133894644!2d-73.98811768459418!3d40.75889597932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style="border:0;"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const submitForm = () => {
  // In a real application, this would submit to a backend
  alert('Thank you for your message! We will get back to you soon.')
  // Reset form
  form.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  }
}

useHead({
  title: 'Contact Us - The Islamic Public School',
  meta: [
    { name: 'description', content: 'Contact The Islamic Public School - Get in touch with us' }
  ]
})
</script>

