<script setup lang="ts">
import sources from '../data/sources.json'
import { useHub } from '../store'
import { ExternalLink } from '@lucide/vue'
const { t } = useHub()
const props = defineProps<{ family: string }>()
const links = sources[props.family as keyof typeof sources]
</script>
<template>
  <div class="refs" v-if="links">
    <a v-for="(link, i) in links" :key="link" :href="link" target="_blank" rel="noopener noreferrer"
      >{{ i ? t('Specifications', '规格资料') : t('2023 pricing', '2023 价格') }} <ExternalLink
    /></a>
  </div>
</template>
