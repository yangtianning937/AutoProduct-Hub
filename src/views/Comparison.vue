<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHub } from '../store'
import { compare, label, money, specs, imagePath, type Vehicle, type Spec } from '../domain'
import TitleBar from '../components/TitleBar.vue'
import { Plus, X, Check, Minus } from '@lucide/vue'
const hub = useHub(),
  { t } = hub
const ids = Array.from(
  new Set(
    String(useRoute().query.ids || '')
      .split(',')
      .filter((id) => hub.car(id)),
  ),
).slice(0, 4)
const selected = ref(ids.length >= 2 ? ids : hub.db.cars.slice(0, 3).map((c) => c.id))
const cars = computed(() => selected.value.map((id) => hub.car(id)))
const different = ref(false)
const rows = computed(() => compare(cars.value, different.value))
function add() {
  selected.value.push(hub.db.cars.find((c) => !selected.value.includes(c.id))!.id)
}
function cell(c: Vehicle, k: Spec) {
  return k === 'price' ? money(c.price) : hub.term(String(c[k]))
}
</script>
<template>
  <TitleBar
    :title="t('Comparison', '配置对比')"
    :subtitle="
      t(
        'Australian variants · Prices exclude on-road costs · AI illustrations',
        '澳洲车型 · 标价不含上路费 · AI 示意图',
      )
    "
  >
    <label class="check"
      ><input type="checkbox" v-model="different" />{{ t('Differences only', '只看差异') }}</label
    >
    <button class="btn primary" :disabled="selected.length >= 4" @click="add">
      <Plus />{{ t('Add variant', '添加版本') }}
    </button></TitleBar
  >
  <p class="swipe">
    {{ t('Swipe across the table to compare variants.', '左右滑动表格可查看其他版本。') }}
  </p>
  <section class="card scroll">
    <table class="compare">
      <thead>
        <tr>
          <th>{{ t('Vehicle', '选择车型') }}</th>
          <th v-for="(c, i) in cars" :key="i">
            <img v-if="c.family" :src="imagePath(c)" alt="" />
            <div class="variant-name">{{ label(c) }}</div>
            <div class="actions">
              <select v-model="selected[i]" :aria-label="'Variant ' + (i + 1)">
                <option
                  v-for="v in hub.db.cars"
                  :key="v.id"
                  :value="v.id"
                  :disabled="v.id !== c.id && selected.includes(v.id)"
                >
                  {{ label(v) }}
                </option>
              </select>
              <button
                class="icon"
                v-if="selected.length > 2"
                aria-label="Remove"
                @click="selected.splice(i, 1)"
              >
                <X />
              </button>
            </div>
            <button class="link" @click="hub.open('detail', c.id)">
              {{ c.local ? t('Local edit', '本地编辑') : t('2023 · Sources', '2023 · 查看来源') }}
            </button>
          </th>
        </tr>
      </thead>
      <tbody>
        <template v-for="g in rows" :key="g.name[0]"
          ><tr>
            <th :colspan="selected.length + 1">{{ t(...g.name) }}</th>
          </tr>
          <tr v-for="k in g.keys" :key="k">
            <td>{{ t(specs[k][0], specs[k][1]) }}</td>
            <td v-for="c in cars" :key="c.id">
              <span v-if="typeof c[k] === 'boolean'" class="binary" :class="{ yes: c[k] }"
                ><Check v-if="c[k]" /><Minus v-else />{{
                  c[k] ? t('Standard', '标配') : t('Not standard', '非标配')
                }}</span
              >
              <template v-else>{{ cell(c, k) }}</template>
            </td>
          </tr></template
        >
      </tbody>
    </table>
    <p v-if="!rows.length" class="pad">
      {{ t('All listed specifications match.', '所列配置均相同。') }}
    </p>
  </section>
</template>
