<script setup lang="ts">
import type { IconName } from '~/content/site'

defineProps<{ name: IconName }>()

const paths: Record<IconName, string> = {
  blocks: 'M9 3h7v7H9z M3 13h7v8H3z M14 13h7v8h-7z',
  pencil: 'M4 20l4-1 13-13-4-4L4 15z M14 5l5 5',
  book: 'M12 6C9 3 5 3 3 4v15c4-1 7 0 9 2 2-2 5-3 9-2V4c-2-1-6-1-9 2z M12 6v15',
  calculator: 'M5 2h14v20H5z M8 6h8v4H8z M8 14h2 M14 14h2 M8 18h2 M14 18h2',
  heart: 'M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6z',
  chat: 'M21 11a9 9 0 0 1-9 9 10 10 0 0 1-4-1l-5 2 2-5a9 9 0 1 1 16-5z',
  menu: 'M3 6h18 M3 12h18 M3 18h18',
  close: 'M5 5l14 14 M19 5 5 19',
  device: 'M4 3h16v13H4z M2 20h20 M9 16v4 M15 16v4',
  wifi: 'M2 8c6-6 14-6 20 0 M5 12c4-4 10-4 14 0 M9 16c2-2 4-2 6 0 M12 20h.01',
  home: 'M2 11 12 3l10 8 M5 10v11h14V10 M9 21v-7h6v7',
  user: 'M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M3 22c0-6 4-9 9-9s9 3 9 9',
  check: 'M3 12l6 6L21 5',
  mail: 'M2 5h20v14H2z M2 6l10 8L22 6',
  arrow: 'M3 12h17 M14 6l6 6-6 6',
  'arrow-up': 'M12 21V3 M5 10l7-7 7 7',
  facebook: 'M14 8h3V4h-3c-3 0-5 2-5 5v2H6v4h3v7h4v-7h3l1-4h-4V9c0-1 0-1 1-1z',
  instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M17.5 6.5h.01',
  tiktok: 'M14 3v11a4 4 0 1 1-4-4 M14 3c1 4 3 5 6 5',
  linkedin: 'M4 4h.01 M4 8v12 M9 20v-7a4 4 0 0 1 8 0v7 M9 13V8',
  twitter: 'M22 5.9a8.4 8.4 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8A11.9 11.9 0 0 1 3 4.8a4.2 4.2 0 0 0 1.3 5.6 4.2 4.2 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 2 19a11.8 11.8 0 0 0 18.2-10 8.4 8.4 0 0 0 1.8-2.1z',
}
</script>

<template>
  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[name]" />
  </svg>
</template>
