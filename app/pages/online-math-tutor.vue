<script setup lang="ts">
const config = useRuntimeConfig().public
const siteUrl = String(config.siteUrl || '').replace(/\/$/, '')

useSeoMeta({
  title: 'Online Math Tutor for Kids | ' + config.siteName,
  description: 'Looking for an online math tutor for your child? Get personalised live online Mathematics lessons for Kindergarten, Primary and Middle School learners.',
  ogTitle: 'Online Math Tutor for Kids | ' + config.siteName,
  ogDescription: 'Personalised online Mathematics tutoring for children, tailored to their level and pace.',
  ogType: 'website',
  ogImage: '/og-image.png',
  twitterCard: 'summary_large_image',
})

useHead({
  link: computed(() => siteUrl ? [{ rel: 'canonical', href: siteUrl + '/online-math-tutor' }] : []),
})

const stages = [
  { name: 'Kindergarten', range: 'Ages 4–6', text: 'Build early number confidence through gentle, age-appropriate Maths learning.' },
  { name: 'Lower Primary', range: 'Primary 1–3', text: 'Strengthen number sense and core Maths understanding as school learning develops.' },
  { name: 'Upper Primary', range: 'Primary 4–6', text: 'Build confidence with Maths concepts and problem-solving at your child’s pace.' },
  { name: 'Middle School', range: 'JSS 1–3 · Grades 7–9', text: 'Get support with more challenging Maths topics and develop independent problem-solving.' },
]
</script>

<template>
  <main id="main">
    <section class="section-space">
      <div class="container-wide stack">
        <p class="eyebrow">Online Mathematics tutoring</p>
        <h1>Online Math Tutor for Kids</h1>
        <p class="hero-lead">Personalised online Maths tutoring for children from Kindergarten to Middle School.</p>
        <p class="muted max-w-3xl">Lessons are shaped around your child’s current level, pace and learning needs, helping them build confidence in Mathematics and problem-solving.</p>
        <div class="flex flex-wrap gap-3">
          <a class="button button-gold" href="/#enrol">Ask about Maths tutoring</a>
          <a class="button button-outline" href="/#programmes">View all programmes</a>
        </div>
      </div>
    </section>

    <section class="section-space alternate" aria-labelledby="math-levels-heading">
      <div class="container-wide">
        <h2 id="math-levels-heading" class="section-heading">Online Maths tutoring by school level</h2>
        <div class="four-grid">
          <article v-for="stage in stages" :key="stage.name" class="card stack">
            <h3>{{ stage.name }}</h3>
            <p class="small-note text-purple font-bold">{{ stage.range }}</p>
            <p class="muted">{{ stage.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-space" aria-labelledby="math-approach-heading">
      <div class="container-wide two-grid">
        <article class="card stack">
          <h2 id="math-approach-heading">Mathematics support that starts at your child’s level</h2>
          <p class="muted">We teach Mathematics online and adapt explanations and pace to the learner. Parents can tell us the class level and the areas where their child would like support.</p>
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
