<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Plus, Search, ChevronRight } from '@lucide/vue'
import { useHub } from '../store'
import { stages, ordered, label, type Kind } from '../domain'
import Status from '../components/Status.vue'
import TitleBar from '../components/TitleBar.vue'
const { kind } = defineProps<{ kind: Kind }>()
const route = useRoute(),
  hub = useHub(),
  { t, term, open } = hub
const isReq = kind === 'requirements'
const status = ref(''),
  priority = ref(''),
  search = ref(''),
  category = ref('')
watch(
  () => route.query.filter,
  (v) => (status.value = String(v ?? '')),
  { immediate: true },
)
const items = computed(() => {
  const all = hub.db[kind]
  return (isReq ? ordered(all) : all).filter(
    (w) =>
      (!priority.value || w.priority === priority.value) &&
      (!category.value || w.category === category.value) &&
      (!status.value || (status.value === 'open' ? w.stage < 2 : w.stage === Number(status.value))) &&
      [w.title, w.zh, w.id, label(hub.car(w.car)), term(w.role), w.origin, w.notes]
        .join(' ')
        .toLowerCase()
        .includes(search.value.trim().toLowerCase()),
  )
})
</script>
<template>
  <TitleBar
    :title="isReq ? t('Requirements', '产品需求') : t('Feedback', '用户反馈')"
    :subtitle="
      t('Demo data · Fictional records for workflow testing', '演示数据 · 所有记录均用于模拟业务流程')
    "
  >
    <button class="btn primary" @click="open(kind)">
      <Plus />{{ isReq ? t('New requirement', '新增需求') : t('New feedback', '新增反馈') }}
    </button></TitleBar
  >
  <div class="filters">
    <label class="search"
      ><Search /><input v-model="search" :placeholder="t('Search records', '搜索记录')"
    /></label>
    <select v-model="status" aria-label="Status">
      <option value="">{{ t('All statuses', '全部状态') }}</option>
      <option v-if="!isReq" value="open">{{ t('Open', '未解决') }}</option>
      <option v-for="(s, i) in stages[kind]" :key="s" :value="String(i)">{{ term(s) }}</option>
    </select>
    <select v-model="priority" aria-label="Priority">
      <option value="">{{ t('All priorities', '全部优先级') }}</option>
      <option>P0</option>
      <option>P1</option>
      <option>P2</option>
    </select>
    <select v-model="category" aria-label="Category">
      <option value="">{{ t('All categories', '全部分类') }}</option>
      <option v-for="s in new Set(hub.db[kind].map((w) => w.category))" :key="s" :value="s">
        {{ term(s) }}
      </option>
    </select>
    <span>{{ items.length }} / {{ hub.db[kind].length }}</span>
  </div>
  <p class="swipe">
    {{
      t('Swipe across for more fields, or tap a row to edit.', '左右滑动查看更多字段，点击行可编辑。')
    }}
  </p>
  <section class="card scroll">
    <table class="records">
      <thead>
        <tr>
          <th>{{ t('Title', '标题') }}</th>
          <th>{{ t('Vehicle', '车型') }}</th>
          <th>{{ t('Category', '分类') }}</th>
          <th>{{ t('Priority', '优先级') }}</th>
          <th>{{ t('Owner', '责任角色') }}</th>
          <th>{{ t('Status', '状态') }}</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="w in items" :key="w.id" @click="open(kind, w.id)">
          <td>
            <button>{{ hub.title(w) }}</button
            ><small>{{ w.id }} {{ w.origin ? ' · ' + w.origin : '' }}</small>
          </td>
          <td>{{ label(hub.car(w.car)) }}</td>
          <td>{{ term(w.category) }}</td>
          <td>
            <span :class="w.priority">{{ w.priority }}</span>
          </td>
          <td>{{ term(w.role) }}</td>
          <td>
            <Status :kind="kind" :stage="w.stage" /><progress
              v-if="isReq"
              max="3"
              :value="w.stage"
            ></progress>
          </td>
          <td><ChevronRight /></td>
        </tr>
      </tbody>
    </table>
    <p v-if="!items.length" class="pad">{{ t('No matching records.', '没有匹配的记录。') }}</p>
  </section>
</template>
