<script setup lang="ts">
import { ref, computed } from 'vue'
import { useHub } from '../store'
import { download, label } from '../domain'
import TitleBar from '../components/TitleBar.vue'
import { Download, FileText, Plus, History } from '@lucide/vue'
const hub = useHub(),
  { t, open } = hub,
  filter = ref('')
const docs = computed(() => hub.db.docs.filter((d) => !filter.value || filter.value === d.car))
const latest = computed(() => docs.value.filter((d, i, a) => a.findIndex((v) => v.car === d.car) === i))
function exportDocs() {
  download(
    [
      [
        'Vehicle ID',
        'Current vehicle',
        'English title',
        'English overview',
        'Selling points',
        'Version',
        'Revision date',
        'Scope',
      ],
      ...docs.value.map((d) => [
        d.car,
        label(hub.car(d.car)),
        d.title,
        d.copy,
        d.points,
        d.version,
        d.date,
        'Independent portfolio draft',
      ]),
    ],
    'briefs',
  )
}
</script>
<template>
  <TitleBar
    :title="t('Product docs', '产品资料')"
    :subtitle="
      t(
        'English product briefs · Independent draft copy · Export includes revision history',
        '英文产品简报 · 独立撰写的草稿 · 导出包含历史版本',
      )
    "
  >
    <button class="btn" :disabled="!docs.length" @click="exportDocs">
      <Download />{{ t('Export CSV', '导出 CSV') }}
    </button>
    <button class="btn primary" @click="open('docs', filter || undefined)">
      <Plus />{{ t('New revision', '新增版本') }}
    </button></TitleBar
  >
  <div class="filters">
    <select v-model="filter" aria-label="Vehicle">
      <option value="">{{ t('All vehicles', '全部车型') }}</option>
      <option v-for="c in hub.db.cars" :key="c.id" :value="c.id">{{ label(c) }}</option>
    </select>
  </div>
  <div class="docs">
    <article class="card pad" v-for="d in latest" :key="d.car">
      <div class="actions">
        <FileText /><b>v{{ d.version }}</b
        ><span v-if="hub.car(d.car).local" class="demo">{{
          t('Check against local edits', '请核对本地修改')
        }}</span>
      </div>
      <h2>{{ d.title }}</h2>
      <p>{{ d.copy }}</p>
      <ul>
        <li v-for="(point, i) in d.points.split('\n')" :key="i">{{ point }}</li>
      </ul>
      <button class="link" @click="open('docs', d.car)">
        <Plus />{{ t('New revision', '新增版本') }}
      </button>
      <details>
        <summary><History /> {{ t('Version history', '版本记录') }}</summary>
        <section v-for="v in docs.filter((a) => a.car === d.car)" :key="v.version">
          <b>v{{ v.version }} · {{ v.date }} · {{ v.title }}</b>
          <p>{{ v.copy }}</p>
          <p>{{ v.points }}</p>
        </section>
      </details>
    </article>
  </div>
  <p v-if="!latest.length">
    {{ t('No brief yet. Create a first revision.', '暂无资料，可新增首个版本。') }}
  </p>
</template>
