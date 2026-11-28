<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  videoId?: string
  title?: string
}>(), {
  videoId: '',
  title: 'SaraçCAD video rehberi',
})

const embedUrl = computed(() => `https://www.youtube-nocookie.com/embed/${props.videoId}?rel=0&modestbranding=1`)
const channelUrl = 'https://www.youtube.com/@SaracCAD'
</script>

<template>
  <figure v-if="props.videoId" class="vt-video">
    <div class="vt-video-frame">
      <iframe
        :src="embedUrl"
        :title="props.title"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      />
    </div>
    <figcaption>{{ props.title }}</figcaption>
  </figure>

  <aside v-else class="vt-video-empty">
    <div class="vt-video-empty-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
        <path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none" />
      </svg>
    </div>
    <div>
      <strong>{{ props.title }}</strong>
      <p>Bu rehberin video anlatımı yakında SaraçCAD kanalında. Tüm eğitimler için kanalı ziyaret edin.</p>
    </div>
    <a :href="channelUrl" target="_blank" rel="noopener noreferrer">
      YouTube ↗
    </a>
  </aside>
</template>
