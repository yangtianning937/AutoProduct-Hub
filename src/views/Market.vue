<script setup lang="ts">
import { computed, ref } from 'vue'
import vehicles from '../data/vehicles.json'
import { money, label } from '../domain'
import { useHub } from '../store'
import TitleBar from '../components/TitleBar.vue'
import { Database } from '@lucide/vue'
const { t, open } = useHub()
const baseline = ref(vehicles[0])
const measure = ref<'price' | 'range' | 'ratio'>('price')
const budget = ref(60000)
const rows = computed(() =>
  vehicles
    .map((c) => ({ ...c, ratio: Math.round(c.price / c.range) }))
    .filter((c) => c.price <= budget.value)
    .sort((a, b) =>
      measure.value === 'range' ? b.range - a.range : a[measure.value] - b[measure.value],
    ),
)
const best = computed(() => [...rows.value].sort((a, b) => b.range - a.range || a.price - b.price)[0])
const entry = computed(() => [...rows.value].sort((a, b) => a.price - b.price)[0])
const delta = computed(() => ({
  price: money(best.value.price - entry.value.price),
  km: best.value.range - entry.value.range,
}))
</script>
<template>
  <TitleBar
    :title="t('Market analysis', '市场分析')"
    :subtitle="
      t(
        'AU electric hatchbacks · Fixed 2023 reference sample · Excludes local edits',
        '澳洲纯电掀背车 · 固定 2023 年公开样本 · 不含本地修改',
      )
    "
  >
    <button class="btn" @click="open('sources')">
      <Database />{{ t('Data sources', '数据来源') }}
    </button></TitleBar
  >
  <div class="filters">
    <label
      >{{ t('Benchmark', '对比基准')
      }}<select v-model="baseline">
        <option v-for="c in vehicles" :key="c.id" :value="c">{{ label(c) }}</option>
      </select></label
    >
    <label
      >{{ t('Budget (AUD)', '预算（澳元）')
      }}<select v-model="budget">
        <option v-for="b in [40000, 45000, 50000, 60000]" :key="b" :value="b">{{ money(b) }}</option>
      </select></label
    >
    <label
      >{{ t('Rank by', '排序指标')
      }}<select v-model="measure">
        <option value="price">{{ t('Price', '标价') }}</option>
        <option value="range">{{ t('WLTP range', 'WLTP 续航') }}</option>
        <option value="ratio">{{ t('Price / km of range', '标价 / 标称公里') }}</option>
      </select></label
    >
  </div>
  <div class="card pad insight">
    <h2>{{ t('Longest range within budget', '预算内标称续航最长') }} · {{ label(best) }}</h2>
    <p>
      {{
        t(
          'Among ' +
            rows.length +
            ' variants at or below ' +
            money(budget) +
            ', this variant offers ' +
            best.range +
            ' km WLTP at ' +
            money(best.price) +
            '.',
          rows.length +
            ' 款标价不高于 ' +
            money(budget) +
            ' 的版本中，该版本标价 ' +
            money(best.price) +
            '，标称续航 ' +
            best.range +
            ' 公里。',
        )
      }}
    </p>
    <p class="trade">
      {{
        t(
          'Compared with the lowest-priced ' +
            label(entry) +
            ', the extra ' +
            delta.price +
            ' buys ' +
            delta.km +
            ' km of rated range. ' +
            (!best.panorama && entry.panorama
              ? 'The cheaper trim also includes a 360° camera.'
              : 'Both include a 360° camera.'),
          '相比最低价的 ' +
            label(entry) +
            '，多付 ' +
            delta.price +
            ' 可获得额外 ' +
            delta.km +
            ' 公里标称续航。' +
            (!best.panorama && entry.panorama
              ? '较便宜的版本还多了 360° 环视。'
              : '两款均标配 360° 环视。'),
        )
      }}
    </p>
    <p>
      {{
        t(
          'Prices exclude on-road costs. Price divided by rated range measures purchase price per rated kilometre. Running costs are excluded. Differences use the selected benchmark even if it exceeds budget.',
          '价格不含上路费。标价除以标称续航表示每公里标称续航对应的购车价格，与实际用车成本不同。差值均相对所选基准计算，即使基准超出预算。',
        )
      }}
    </p>
  </div>
  <section class="card scroll">
    <table class="market">
      <thead>
        <tr>
          <th>{{ t('Variant', '版本') }}</th>
          <th>
            {{ measure === 'price' ? 'AUD' : measure === 'range' ? 'WLTP (km)' : 'AUD / WLTP km' }}
          </th>
          <th>Δ AUD</th>
          <th>Δ km</th>
          <th>{{ t('360° camera', '360° 环视') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="c in rows" :key="c.id" :class="{ highlight: c.id === baseline.id }">
          <td>{{ label(c) }}</td>
          <td>
            <div class="bar">
              <i
                :style="{ width: (c[measure] / Math.max(...rows.map((r) => r[measure]))) * 100 + '%' }"
              ></i
              ><b>{{ measure === 'range' ? c.range : money(c[measure]) }}</b>
            </div>
          </td>
          <td>
            {{ c.price > baseline.price ? '+' : ''
            }}{{ (c.price - baseline.price).toLocaleString('en-AU') }}
          </td>
          <td>{{ c.range > baseline.range ? '+' : '' }}{{ c.range - baseline.range }}</td>
          <td>{{ c.panorama ? t('Standard', '标配') : t('Not standard', '非标配') }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
