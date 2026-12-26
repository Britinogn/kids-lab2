<script setup lang="ts">
const config = useRuntimeConfig().public
const siteUrl = String(config.siteUrl || '').replace(/\/$/, '')

useSeoMeta({
  title: 'Online English Tutor for Kids | ' + config.siteName,
  description: 'Find an online English tutor for your child. Personalised live online English lessons for Kindergarten, Primary and Middle School learners.',
  ogTitle: 'Online English Tutor for Kids | ' + config.siteName,
  ogDescription: 'Personalised online English tutoring for children, tailored to their level and pace.',
  ogType: 'website',
  ogImage: '/og-image.png',
  twitterCard: 'summary_large_image',
})

useHead({
  link: computed(() => siteUrl ? [{ rel: 'canonical', href: siteUrl + '/online-english-tutor' }] : []),
})

const stages = [
  { name: 'Kindergarten', range: 'Ages 4–6', text: 'Build early language, listening and literacy foundations with gentle support.' },
  { name: 'Lower Primary', range: 'Primary 1–3', text: 'Develop reading fluency, spelling and clear written expression.' },
  { name: 'Upper Primary', range: 'Primary 4–6', text: 'Strengthen comprehension, writing and confident communication.' },
  { name: 'Middle School', range: 'JSS 1–3 · Grades 7–9', text: 'Get support with more advanced reading, writing and English language skills.' },
]
</script>

<template>
  <main id="main">
    <section class="section-space">
      <div class="container-wide stack">
        <p class="eyebrow">Online English tutoring</p>
        <h1>Online English Tutor for Kids</h1>
        <p class="hero-lead">Personalised online English tutoring for children from Kindergarten to Middle School.</p>
        <p class="muted max-w-3xl">Lessons are tailored to your child’s current level and pace, supporting reading, writing and speaking with confidence.</p>
        <div class="flex flex-wrap gap-3">
          <a class="button button-gold" href="/#enrol">Ask about English tutoring</a>
          <a class="button button-outline" href="/#programmes">View all programmes</a>
        </div>
      </div>
    </section>

    <section class="section-space alternate" aria-labelledby="english-levels-heading">
      <div class="container-wide">
        <h2 id="english-levels-heading" class="section-heading">Online English tutoring by school level</h2>
        <div class="four-grid">
          <article v-for="stage in stages" :key="stage.name" class="card stack">
            <h3>{{ stage.name }}</h3>
            <p class="small-note text-purple font-bold">{{ stage.range }}</p>
            <p class="muted">{{ stage.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-space" aria-labelledby="english-approach-heading">
      <div class="container-wide two-grid">
        <article class="card stack">
          <h2 id="english-approach-heading">English lessons built around your child</h2>
          <p class="muted">We support children’s reading, writing and speaking through online English lessons adapted to their learning needs and pace.</p>
        </article>
        <article class="card stack">
          <h2>How to get started</h2>
          <p class="muted">Send an enrolment enquiry with your child’s class and learning needs. We’ll discuss the programme, schedule and fees with you.</p>
          <a class="button button-navy" href="/#enrol">Enrol your child</a>
        </article>
      </div>
    </section>
  </main>
</template>
