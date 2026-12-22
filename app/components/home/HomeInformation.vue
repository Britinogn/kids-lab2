<script setup lang="ts">
import { siteContent } from '~/content/site'

const config = useRuntimeConfig().public
const { chatLink, available } = useWhatsApp()
</script>

<template>
  <div>
    <section id="about" class="section-space" aria-labelledby="about-heading">
      <div class="container-wide about-grid">
        <div class="about-photos">
          <ImageSlot v-bind="siteContent.images.about" src="/images/happychild.jpg"/>
          <ImageSlot v-bind="siteContent.images.reading" src="/images/happychild.jpg" warm />
        </div>
        <div class="stack">
          <div>
            <p class="eyebrow">About Us</p>
            <h2 id="about-heading">Learning that starts with the child.</h2>
          </div>
          <p v-for="paragraph in siteContent.about" :key="paragraph" :class="{ 'small-note': paragraph.startsWith('[') }">{{ paragraph.replace('Kiddies HomeLab Online Academy', String(config.siteName)) }}</p>
          <div><a class="button button-navy" href="#enrol" data-action="enrol">Enrol Your Child</a></div>
        </div>
      </div>
    </section>

    <section class="section-space" aria-labelledby="subjects-heading">
      <div class="container-wide">
        <h2 id="subjects-heading">What your child will learn</h2>
        <p class="muted mt-4 mb-7">Mathematics and English are our two core subjects, taught at your child’s level.</p>
        <div class="two-grid">
          <article v-for="(subject, index) in siteContent.subjects" :key="subject.name" class="card stack" :class="index ? 'top-gold' : 'top-purple'">
            <IconSet :name="subject.icon" />
            <h3>{{ subject.name }}</h3>
            <p class="muted">{{ subject.description }}</p>
            <div class="flex flex-wrap gap-2"><span v-for="topic in subject.topics" :key="topic" class="tag">{{ topic }}</span></div>
          </article>
        </div>
      </div>
    </section>

    <section id="programmes" class="section-space alternate" aria-labelledby="programmes-heading">
      <div class="container-wide">
        <h2 id="programmes-heading" class="section-heading">Our programmes</h2>
        <div class="four-grid">
          <article v-for="programme in siteContent.programmes" :key="programme.name" class="card programme-card">
            <IconSet :name="programme.icon" />
            <h3>{{ programme.name }}</h3>
            <p class="small-note text-purple font-bold">{{ programme.range }}</p>
            <p class="muted">{{ programme.description }}</p>
            <p class="small-note"><strong>Core subjects:</strong> Mathematics, English</p>
            <a class="button button-outline" href="#enrol" :data-programme="programme.name">Ask about this programme</a>
          </article>
        </div>
      </div>
    </section>

    <section id="special-needs" class="section-space purple-section grid-pattern" aria-labelledby="support-heading">
      <div class="container-wide split">
        <div class="stack">
          <h2 id="support-heading">Special Needs Support</h2>
          <p>Children learn in different ways. We adapt the pace, format and attention to suit your child, and we talk with you about what helps.</p>
          <p class="small-note muted">This is learning support, not medical or therapeutic care.</p>
          <div><a class="button button-gold" href="#enrol" :data-programme="siteContent.special.name">Talk to us about your child</a></div>
        </div>
        <div class="principle-grid">
          <article v-for="item in siteContent.principles" :key="item.title" class="dark-card">
            <h3 class="text-xl">{{ item.title }}</h3><p class="small-note muted">{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-space" aria-labelledby="steps-heading">
      <div class="container-wide">
        <h2 id="steps-heading" class="section-heading">How enrolment works</h2>
        <div class="four-grid">
          <article v-for="(step, index) in siteContent.steps" :key="step.title" class="card stack">
            <span class="step-number">{{ index + 1 }}</span>
            <h3>{{ step.title }}</h3><p class="muted">{{ step.text }}</p>
          </article>
        </div>
        <p class="small-note mt-5">[Confirm the real enrolment process before launch]</p>
      </div>
    </section>

    <section id="why-choose-us" class="section-space" aria-labelledby="why-heading">
      <div class="container-wide">
        <h2 id="why-heading" class="section-heading">Why parents choose us</h2>
        <div class="three-grid">
          <article v-for="(benefit, index) in siteContent.benefits" :key="benefit.title" class="card" :class="index % 2 ? 'top-gold' : 'top-purple'">
            <h3>{{ benefit.title }}</h3><p class="muted mt-2">{{ benefit.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-space alternate" aria-labelledby="tutors-heading">
      <div class="container-wide">
        <h2 id="tutors-heading">Meet the tutors</h2>
        <p class="muted mt-4 mb-7">Real tutor names, photos and qualifications go here once confirmed.</p>
        <div class="three-grid">
          <article v-for="(tutor, index) in siteContent.tutors" :key="index" class="card stack">
            <ImageSlot v-bind="siteContent.images.tutor" src="/images/happychild.jpg" class="aspect-[1.6]" />
            <h3>{{ tutor.name }}</h3><p class="small-note">{{ tutor.qualification }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-space dark-section grid-pattern" aria-labelledby="online-heading">
      <div class="container-wide split">
        <div><h2 id="online-heading">Learning online, made simple</h2><p class="muted mt-4">Lessons run live on [platform to confirm]. You don’t need special software or skills.</p></div>
        <div class="principle-grid">
          <article v-for="item in siteContent.online" :key="item.title" class="dark-card">
            <h3 class="text-xl">{{ item.title }}</h3><p class="small-note muted">{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="testimonials" class="section-space alternate" aria-labelledby="testimonials-heading">
      <div class="container-wide">
        <h2 id="testimonials-heading" class="section-heading">From parents</h2>
        <div class="three-grid">
          <article v-for="(testimonial, index) in siteContent.testimonials" :key="index" class="card ruled stack">
            <p>{{ testimonial.quote }}</p>
            <p class="small-note text-purple font-bold">Placeholder · {{ testimonial.author }}</p>
          </article>
        </div>
        <p class="small-note mt-5">Placeholders only. Replace with real, permitted parent feedback.</p>
      </div>
    </section>

    <section class="section-space" aria-labelledby="fees-heading">
      <div class="container-wide">
        <h2 id="fees-heading" class="section-heading">Fees and schedule</h2>
        <div class="two-grid">
          <article class="card"><h3>Fees</h3><p class="muted mt-2">{{ config.showFees ? siteContent.fees : 'Ask on WhatsApp for current fees.' }}</p></article>
          <article class="card"><h3>Lesson times</h3><p class="muted mt-2">{{ siteContent.schedule }}</p></article>
        </div>
      </div>
    </section>

    <section class="purple-section py-8" aria-labelledby="chat-heading">
      <div class="container-wide flex flex-wrap items-center justify-between gap-5">
        <div><h2 id="chat-heading" class="text-2xl">Questions about fees, lessons or your child’s needs?</h2><p class="muted">Ask us on WhatsApp. We reply personally.</p></div>
        <a class="button button-gold" :href="chatLink" :target="available ? '_blank' : undefined" :rel="available ? 'noopener noreferrer' : undefined" data-whatsapp="strip">Chat on WhatsApp</a>
      </div>
    </section>

  </div>
</template>
