<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  CarFront,
  MessagesSquare,
  ClipboardList,
  CircleCheckBig,
  Plus,
  Download,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  ArrowUpRight,
} from '@lucide/vue'
import { useHub } from '../store'
import { stages, ordered, nameOf, money, download, imagePath } from '../domain'
import TitleBar from '../components/TitleBar.vue'
import Status from '../components/Status.vue'
const hub = useHub(),
  { t, open } = hub
const models = computed(() => new Set(hub.db.cars.map((c) => c.brand + '|' + c.model)).size)
const index = ref(0)
const slides = computed(() =>
  hub.db.cars.filter((c, i, all) => c.family && all.findIndex((o) => o.family === c.family) === i),
)
const current = computed(() => slides.value[index.value % slides.value.length])
const counts = computed(() =>
  stages.requirements.map((_, i) => hub.db.requirements.filter((w) => w.stage === i).length),
)
const total = computed(() => hub.db.requirements.length)
const queue = computed(() => ordered(hub.db.requirements.filter((w) => w.stage !== 3)).slice(0, 4))
const stats = computed(() => {
  const pending = hub.db.feedback.filter((w) => w.stage < 2)
  return [
    {
      icon: CarFront,
      title: t('Vehicle models', '车系数量'),
      value: models.value,
      hint: t(hub.db.cars.length + ' variants', hub.db.cars.length + ' 个版本'),
      url: '/vehicles',
    },
    {
      icon: MessagesSquare,
      title: t('Open feedback', '未解决反馈'),
      value: pending.length,
      hint: t(
        pending.filter((w) => w.priority === 'P0').length + ' critical',
        pending.filter((w) => w.priority === 'P0').length + ' 个紧急问题',
      ),
      url: '/feedback?filter=open',
    },
    {
      icon: ClipboardList,
      title: t('Requirements', '产品需求'),
      value: total.value,
      hint: t(counts.value[1] + ' in progress', counts.value[1] + ' 个开发中'),
      url: '/requirements',
    },
    {
      icon: CircleCheckBig,
      title: t('Completion rate', '需求完成率'),
      value: Math.round((counts.value[3] / total.value) * 100) + '%',
      hint: t(counts.value[3] + ' completed', counts.value[3] + ' 个已完成'),
      url: '/requirements?filter=3',
    },
  ]
})
const colors = ['#9aaac4', '#3867f6', '#ffb443', '#19b78b']
const ring = computed(() => {
  let from = 0
  return (
    'conic-gradient(' +
    counts.value
      .map((n, i) => {
        const start = from
        const arc = (n / total.value) * 360
        from += arc
        return n
          ? colors[i] +
              ' ' +
              start +
              'deg ' +
              (from - Math.min(2, arc / 5)) +
              'deg,white ' +
              (from - Math.min(2, arc / 5)) +
              'deg ' +
              from +
              'deg'
          : ''
      })
      .filter(Boolean)
      .join(',') +
    ')'
  )
})
function report() {
  download(
    [
      ['Dashboard', 'Value', 'Detail', 'AU 2023 / Demo workflow'],
      ...stats.value.map((s) => [s.title, s.value, s.hint, 'Demo']),
      ...stages.requirements.map((s, i) => [s, counts.value[i], 'Requirements', 'Demo']),
    ],
    'dashboard',
  )
}
</script>
<template>
  <TitleBar
    :title="t('Dashboard', '工作看板')"
    :subtitle="
      t('Australian EV portfolio overview · Demo workspace', '澳大利亚电动车产品概览 · 演示工作区')
    "
  >
    <button class="btn" @click="report"><Download />{{ t('Export CSV', '导出 CSV') }}</button>
    <button class="btn primary" @click="open('requirements')">
      <Plus />{{ t('New requirement', '新增需求') }}
    </button>
  </TitleBar>
  <div class="stats">
    <RouterLink v-for="s in stats" :key="s.url" :to="s.url" class="card stat">
      <div>
        <span>{{ s.title }}</span
        ><strong>{{ s.value }}</strong
        ><small>{{ s.hint }}</small>
      </div>
      <b><component :is="s.icon" /></b>
    </RouterLink>
  </div>
  <div class="dashboard">
    <section class="hero" :style="{ backgroundImage: 'url(' + imagePath(current) + ')' }">
      <div class="hero-body">
        <div class="eyebrow"><span></span>{{ t('Vehicle spotlight', '精选车型') }}</div>
        <h2>{{ nameOf(current) }}</h2>
        <p>{{ current.trim }} · {{ current.type }}</p>
        <div class="spec-line">
          <div>
            {{ money(current.price) }}<small>{{ t('AUD · excl. ORC', '澳元 · 不含上路费') }}</small>
          </div>
          <div>
            {{ current.range }} km<small>{{ t('WLTP range', 'WLTP 续航') }}</small>
          </div>
        </div>
        <button @click="open('detail', current.id)">
          {{ t('View details', '查看详情') }} <ArrowRight />
        </button>
      </div>
      <div class="hero-nav">
        <button
          aria-label="Previous vehicle"
          @click="index = (index + slides.length - 1) % slides.length"
        >
          <ChevronLeft /></button
        ><button aria-label="Next vehicle" @click="index = (index + 1) % slides.length">
          <ChevronRight />
        </button>
      </div>
      <small class="illustration"
        >{{ t('AI illustration', 'AI 示意图') }} ·
        {{ current.local ? t('Local', '本地') : 'AU 2023' }}</small
      >
    </section>
    <section class="card distribution">
      <div class="section-title">
        <h2>{{ t('Requirement status', '需求状态') }}</h2>
        <RouterLink to="/requirements" :aria-label="t('Requirements', '需求列表')"
          ><ArrowUpRight
        /></RouterLink>
      </div>
      <div class="chart">
        <div class="donut" :style="{ background: ring }">
          <div>
            <strong>{{ total }}</strong
            >{{ t('Total', '总计') }}
          </div>
        </div>
        <div class="legend">
          <RouterLink v-for="(s, i) in stages.requirements" :key="s" :to="'/requirements?filter=' + i"
            ><i :style="{ background: colors[i] }"></i>{{ hub.term(s)
            }}<b>{{ counts[i] }}</b></RouterLink
          >
        </div>
      </div>
    </section>
    <section class="card recent">
      <div class="section-title">
        <h2>
          {{ t('Recent feedback', '最新反馈') }}
          <span class="demo">{{ t('Demo data', '演示数据') }}</span>
        </h2>
        <RouterLink to="/feedback">{{ t('View all', '查看全部') }}<ArrowRight /></RouterLink>
      </div>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th>{{ t('Issue', '问题') }}</th>
              <th>{{ t('Vehicle', '车型') }}</th>
              <th>{{ t('Priority', '优先级') }}</th>
              <th>{{ t('Status', '状态') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="w in hub.db.feedback.slice(0, 5)" :key="w.id" @click="open('feedback', w.id)">
              <td>
                <button>{{ hub.title(w) }}</button>
              </td>
              <td>{{ nameOf(hub.car(w.car)) }}</td>
              <td>
                <span :class="w.priority">{{ w.priority }}</span>
              </td>
              <td><Status kind="feedback" :stage="w.stage" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
    <section class="card queue">
      <div class="section-title">
        <h2>{{ t('Priority queue', '优先需求') }}</h2>
        <RouterLink to="/requirements">{{ t('View all', '查看全部') }}<ArrowRight /></RouterLink>
      </div>
      <button v-for="w in queue" :key="w.id" @click="open('requirements', w.id)">
        <span :class="w.priority">{{ w.priority }}</span>
        <div>
          {{ hub.title(w) }}<small>{{ w.id }} · {{ nameOf(hub.car(w.car)) }}</small>
        </div>
        <ChevronRight />
      </button>
      <p v-if="!queue.length">{{ t('All requirements completed.', '全部需求已完成。') }}</p>
    </section>
  </div>
</template>
