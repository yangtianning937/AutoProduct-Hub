<script setup lang="ts">
import { useHub } from '../store'
import { stages, type Kind } from '../domain'
defineProps<{ kind: Kind; stage: number }>()
const hub = useHub()
</script>
<template>
  <span class="status" :class="'s' + (kind === 'feedback' ? [0, 1, 3][stage] : stage)">{{
    hub.term(stages[kind][stage])
  }}</span>
</template>
