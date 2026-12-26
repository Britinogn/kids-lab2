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
          <ImageSlot v-bind="siteContent.images.about" src="/images/founder.jpeg" fit="cover"/>
          <ImageSlot v-bind="siteContent.images.reading" src="/images/aboutimg2.jpeg"  warm />
        </div>
        <div class="stack">
          <div>
            <p class="eyebrow">About Us</p>
            <h2 id="about-heading">About Us – Kiddies HomeLab</h2>
          </div>
          <p v-for="paragraph in siteContent.about" :key="paragraph" :class="{ 'small-note': paragraph.startsWith('[') }">{{ paragraph.replace('Kiddies HomeLab Online Academy', String(config.siteName)) }}</p>
          <p><strong>Our Motto:</strong> <em>{{ siteContent.aboutMotto }}</em></p>
          <div>
            <p><strong>{{ siteContent.coordinator }}</strong></p>
            <p class="small-note">{{ siteContent.coordinatorTitle }}</p>
          </div>
          <div><a class="button button-navy" href="#enrol" data-action="enrol">Enrol Your Child</a></div>
        </div>
      </div>
    </section>

    <section id="founder" class="section-space alternate" aria-labelledby="founder-heading">
      <div class="container-wide founder-grid">
        <ImageSlot
          v-bind="siteContent.images.founder" src="/images/founder.jpeg"
          fit="cover"
          class="founder-photo"
        />
        <div class="founder-copy stack">
          <p class="eyebrow">Meet our founder</p>
          <h2 id="founder-heading">{{ siteContent.founder.name }}</h2>
          <p class="founder-role">{{ siteContent.founder.role }}</p>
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
            <a class="button button-outline" :href="subject.href">Explore online {{ subject.name }} tutoring</a>
            <div class="flex flex-wrap gap-2">
              <!-- <span v-for="topic in subject.topics" :key="topic" class="tag">{{ topic }}</span> -->
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="programmes" class="section-space alternate" aria-labelledby="programmes-heading">
      <div class="container-wide">
        <h2 id="programmes-heading" class="section-heading">Our programmes</h2>
        <div class="four-grid">
          <article v-for="programme in siteContent.programmes" :id="programme.name.toLowerCase().replaceAll(' ', '-')" :key="programme.name" class="card programme-card">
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
      <div class="container-wide special-layout">
        <div class="special-intro stack">
          <p class="eyebrow special-eyebrow">Personalised learning support</p>
          <h2 id="support-heading">{{ siteContent.special.name }}</h2>
          <p class="special-tagline">{{ siteContent.special.tagline }}</p>
          <p v-for="paragraph in siteContent.special.introduction" :key="paragraph">{{ paragraph }}</p>
          <div class="special-action">
            <a class="button button-gold" href="#enrol" :data-programme="siteContent.special.name">Talk to us about your child</a>
          </div>
        </div>
        <div class="special-support dark-card">
          <h3>Our support includes</h3>
          <ul class="support-list">
            <li v-for="item in siteContent.special.support" :key="item">
              <IconSet name="check" />
              <span>{{ item }}</span>
            </li>
          </ul>
          <p class="small-note muted special-disclaimer">This is learning support, not medical or therapeutic care.</p>
        </div>
        <div class="special-commitment">
          <h3>Our Commitment</h3>
          <p v-for="item in siteContent.special.commitment" :key="item">{{ item }}</p>
          <p class="special-motto">Every Child Counts, Every Child Matters.</p>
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
        <!-- <p class="small-note mt-5">[Confirm the real enrolment process before launch]</p> -->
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

    <section class="section-space dark-section grid-pattern" aria-labelledby="online-heading">
      <div class="container-wide split">
        <div><h2 id="online-heading">Learning online, made simple</h2><p class="muted mt-4">Lesson run live in zoom or Google meet. You don’t need special software or skills.</p></div>
        <div class="principle-grid">
          <article v-for="item in siteContent.online" :key="item.title" class="dark-card">
            <h3 class="text-xl">{{ item.title }}</h3><p class="small-note muted">{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="testimonials" class="section-space alternate" aria-labelledby="testimonials-heading">
      <div class="container-wide">
        <div class="section-heading">
          <p class="eyebrow">From parents</p>
          <h2 id="testimonials-heading">What Parents Are Saying</h2>
          <h3 class="mt-3">Hear From Our Happy Parents</h3>
          <p class="muted mt-3 max-w-3xl">{{ siteContent.testimonialsIntro }}</p>
        </div>
        <div class="testimonials-grid">
          <article v-for="(testimonial, index) in siteContent.testimonials" :key="index" class="card ruled stack">
            <h3>{{ testimonial.title }}</h3>
            <p>{{ testimonial.quote }}</p>
            <p class="small-note text-purple font-bold">— {{ testimonial.author }}</p>
            <!-- <span class="testimonial-placeholder">Sample testimonial · Confirm before publishing</span> -->
          </article>
        </div>
        <p class="testimonial-motto">Every Child Counts, Every Child Matters.</p>
      </div>
    </section>

    <!-- <section class="section-space" aria-labelledby="fees-heading">
      <div class="container-wide">
        <h2 id="fees-heading" class="section-heading">Fees and schedule</h2>
        <div class="two-grid">
          <article class="card"><h3>Fees</h3><p class="muted mt-2">{{ config.showFees ? siteContent.fees : 'Ask on WhatsApp for current fees.' }}</p></article>
          <article class="card"><h3>Lesson times</h3><p class="muted mt-2">{{ siteContent.schedule }}</p></article>
        </div>
      </div>
    </section> -->

    <section class="purple-section py-8" aria-labelledby="chat-heading">
      <div class="container-wide flex flex-wrap items-center justify-between gap-5">
        <div><h2 id="chat-heading" class="text-2xl">Questions about fees, lessons or your child’s needs?</h2><p class="muted">Ask us on WhatsApp. We reply personally.</p></div>
        <a class="button button-gold" :href="chatLink" :target="available ? '_blank' : undefined" :rel="available ? 'noopener noreferrer' : undefined" data-whatsapp="strip">Chat on WhatsApp</a>
      </div>
    </section>

  </div>
</template>
