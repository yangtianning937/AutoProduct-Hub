<script setup lang="ts">
import { computed, ref } from 'vue'
import { Plus, Columns2, Pencil, Search, CarFront } from '@lucide/vue'
import { useHub } from '../store'
import { label, imagePath, money } from '../domain'
import TitleBar from '../components/TitleBar.vue'
const hub = useHub(),
  { t, open } = hub
const search = ref(''),
  brand = ref(''),
  selected = ref<string[]>([])
const list = computed(() =>
  hub.db.cars.filter(
    (c) =>
      (!brand.value || c.brand === brand.value) &&
      label(c).toLowerCase().includes(search.value.trim().toLowerCase()),
  ),
)
</script>
<template>
  <TitleBar
    :title="t('Vehicles', '车型管理')"
    :subtitle="
      t(
        'Australia · 2023 list prices in AUD, before on-road costs · AI illustrations',
        '澳洲 · 2023 年历史澳元标价，不含上路费 · AI 示意图',
      )
    "
  >
    <RouterLink
      class="btn"
      :to="{ path: '/comparison', query: { ids: selected.join(',') } }"
      :class="{ disabled: selected.length === 1 }"
      ><Columns2 />{{ t('Compare', '对比') }} {{ selected.length || '' }}</RouterLink
    >
    <button class="btn primary" @click="open('vehicles')">
      <Plus />{{ t('Add vehicle', '新增车型') }}
    </button></TitleBar
  >
  <div class="filters">
    <label class="search"
      ><Search /><input v-model="search" :placeholder="t('Search vehicles', '搜索车型或版本')"
    /></label>
    <select v-model="brand" aria-label="Brand">
      <option value="">{{ t('All brands', '所有品牌') }}</option>
      <option v-for="b in new Set(hub.db.cars.map((c) => c.brand))" :key="b">{{ b }}</option>
    </select>
    <span>{{ t('Select 2–4 variants to compare', '可选择 2–4 个版本进行对比') }}</span>
  </div>
  <section class="vehicle-grid">
    <article v-for="c in list" :key="c.id" class="card car">
      <button class="photo" @click="open('detail', c.id)">
        <img v-if="c.family" :src="imagePath(c)" alt="" /><CarFront v-else /><span>{{
          c.local ? t('Local edit', '本地编辑') : 'AU 2023'
        }}</span>
      </button>
      <div>
        <h2>
          <button @click="open('detail', c.id)">{{ label(c) }}</button>
        </h2>
        <p>{{ c.type }} · {{ c.range }} km WLTP · {{ c.power }} kW</p>
        <strong>{{ money(c.price) }}</strong>
        <div class="actions">
          <label class="check"
            ><input
              type="checkbox"
              v-model="selected"
              :value="c.id"
              :disabled="selected.length >= 4 && !selected.includes(c.id)"
            />{{ t('Compare', '对比') }}</label
          >
          <button class="icon" :aria-label="t('Edit', '编辑')" @click="open('vehicles', c.id)">
            <Pencil /></button
          ><button class="link" @click="open('detail', c.id)">
            {{ t('View details', '查看详情') }}
          </button>
        </div>
      </div>
    </article>
  </section>
  <p v-if="!list.length">{{ t('No matching vehicles.', '未找到匹配车型。') }}</p>
</template>
