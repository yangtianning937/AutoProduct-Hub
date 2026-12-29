<script setup lang="ts">
import { ref, watchEffect, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  LayoutDashboard,
  CarFront,
  Columns2,
  Files,
  MessagesSquare,
  ClipboardList,
  ChartNoAxesCombined,
  Database,
  Settings2,
  ChevronRight,
  Bell,
  PanelLeft,
  Menu,
  X,
  Globe2,
  Check,
} from '@lucide/vue'
import { useHub } from './store'
import Editor from './components/Editor.vue'
const hub = useHub(),
  { t, open } = hub,
  route = useRoute()
const mobile = ref(false),
  compact = ref(false)
const links = [
  ['/', LayoutDashboard, 'Dashboard', '工作看板'],
  ['/vehicles', CarFront, 'Vehicles', '车型管理'],
  ['/comparison', Columns2, 'Comparison', '配置对比'],
  ['/documents', Files, 'Product docs', '产品资料'],
  ['/feedback', MessagesSquare, 'Feedback', '用户反馈'],
  ['/requirements', ClipboardList, 'Requirements', '产品需求'],
  ['/market', ChartNoAxesCombined, 'Market analysis', '市场分析'],
] as const
const active = computed(() => links.find((l) => l[0] === route.path) || links[0])
const alerts = computed(() => hub.db.feedback.filter((w) => w.stage === 0).length)
watchEffect(() => {
  document.documentElement.lang = hub.zh ? 'zh-CN' : 'en'
  document.title = t(active.value[2], active.value[3]) + ' · AutoProduct-Hub'
})
watch(
  () => route.fullPath,
  () => {
    mobile.value = false
    hub.panel = undefined
  },
)
function show(kind: 'sources' | 'settings') {
  mobile.value = false
  open(kind)
}
</script>
<template>
  <div :class="{ compact, mobile }" @keydown.esc="mobile = false">
    <button v-if="mobile" class="veil" aria-label="Close" @click="mobile = false"></button>
    <aside>
      <RouterLink to="/" class="brand"
        ><img src="/logo.svg" alt="" /><strong>AutoProduct<span> Hub</span></strong
        ><X class="phone" @click.prevent="mobile = false"
      /></RouterLink>
      <nav>
        <template v-for="([path, icon, en, cn], i) in links" :key="path">
          <small v-if="i === 0 || i === 4">{{
            i === 0 ? t('Workspace', '产品工作台') : t('Product insights', '产品洞察')
          }}</small>
          <RouterLink :to="path" :title="t(en, cn)" @click="mobile = false"
            ><component :is="icon" /><span>{{ t(en, cn) }}</span
            ><b v-if="path === '/feedback' && alerts">{{ alerts }}</b></RouterLink
          >
        </template>
      </nav>
      <nav class="bottom">
        <button @click="show('sources')" :title="t('Data sources', '数据来源')">
          <Database /><span>{{ t('Data sources', '数据来源') }}</span>
        </button>
        <button @click="show('settings')" :title="t('Settings', '设置')">
          <Settings2 /><span>{{ t('Settings', '设置') }}</span>
        </button>
      </nav>
      <button class="profile" @click="show('settings')">
        <b>AP</b
        ><span
          >{{ t('Portfolio demo', '个人作品演示')
          }}<em>{{ t('Local workspace', '本地工作区') }}</em></span
        >
      </button>
    </aside>
    <div class="shell">
      <header>
        <button class="icon desktop" aria-label="Sidebar" @click="compact = !compact">
          <PanelLeft /></button
        ><button class="icon phone" aria-label="Menu" @click="mobile = true"><Menu /></button>
        <div class="crumb">
          <span>{{ t('Workspace', '工作台') }}</span
          ><ChevronRight />{{ t(active[2], active[3]) }}
        </div>
        <div class="tools">
          <span class="country"><span>🇦🇺</span>{{ t('Australia', '澳大利亚') }}</span
          ><i></i>
          <button
            @click="hub.zh = !hub.zh"
            class="language"
            :title="t('Switch to Chinese', 'Switch to English')"
          >
            <Globe2 />{{ hub.zh ? '中文' : 'EN' }}
          </button>
          <button class="icon" aria-label="Notifications" @click="open('alerts')">
            <Bell /><b v-if="alerts"></b>
          </button>
        </div>
      </header>
      <main>
        <div v-if="hub.error" class="warning">
          {{
            t(
              'Local storage unavailable or unreadable. Changes may be lost.',
              '无法读写本地数据，更改可能丢失。',
            )
          }}
        </div>
        <RouterView :key="route.path" />
        <footer>
          {{
            t(
              'Independent portfolio project · No manufacturer affiliation · Feedback and requirements are simulated.',
              '独立个人作品 · 与车企无官方关联 · 反馈与需求均为演示数据。',
            )
          }}
        </footer>
      </main>
    </div>
    <Editor v-if="hub.panel" :key="JSON.stringify(hub.panel)" />
    <div v-if="hub.notice && !hub.error" class="toast" role="status"><Check />{{ hub.notice }}</div>
  </div>
</template>
