<script setup lang="ts">
import { siteContent } from '~/content/site'

const levels = [...siteContent.programmes, siteContent.special]
</script>

<template>
  <section class="levels container-wide" aria-label="Learning levels">
    <div class="levels-grid">
      <a v-for="level in levels" :key="level.name" class="card level-card" :href="level.name === siteContent.special.name ? '#special-needs' : '#programmes'">
        <IconSet :name="level.icon" />
        <span class="level-title">{{ level.name }}</span>
        <p class="small-note">{{ level.short }}</p>
      </a>
    </div>
  </section>
</template>
