<script setup lang="ts">
import { ref, watch } from 'vue'
import { useHub } from '../store'
import { label } from '../domain'
const { id } = defineProps<{ id?: string }>()
const hub = useHub(),
  { t } = hub
const car = ref(id || hub.db.cars[0].id),
  title = ref(''),
  copy = ref(''),
  points = ref(''),
  version = ref(1)
watch(
  car,
  (v) => {
    const last = hub.db.docs.find((d) => d.car === v)
    title.value = last?.title || label(hub.car(v))
    copy.value = last?.copy || ''
    points.value = last?.points || ''
    version.value = (last?.version || 0) + 1
  },
  { immediate: true },
)
function save() {
  hub.db.docs.unshift({
    car: car.value,
    title: title.value.trim(),
    copy: copy.value.trim(),
    points: points.value.trim(),
    version: version.value,
    date: new Date().toISOString(),
  })
  hub.done()
}
</script>
<template>
  <form class="pad" @submit.prevent="save">
    <label
      >{{ t('Vehicle', '车型')
      }}<select v-model="car">
        <option v-for="c in hub.db.cars" :key="c.id" :value="c.id">{{ label(c) }}</option>
      </select></label
    >
    <label
      >{{ t('English title', '英文标题') }} · v{{ version
      }}<input v-model="title" required maxlength="150"
    /></label>
    <label
      >{{ t('English overview', '英文简介')
      }}<textarea v-model="copy" rows="5" required maxlength="4000"></textarea>
    </label>
    <label
      >{{ t('Selling points · One per line', '英文卖点 · 每行一条')
      }}<textarea v-model="points" rows="4" required maxlength="2000"></textarea>
    </label>
    <div class="form-foot">
      <button class="btn primary" :disabled="!title.trim() || !copy.trim() || !points.trim()">
        {{ t('Save revision', '保存版本') }}
      </button>
    </div>
  </form>
</template>
