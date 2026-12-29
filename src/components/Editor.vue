<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, computed } from 'vue'
import { X, Pencil } from '@lucide/vue'
import { useHub } from '../store'
import { label, compare, specs, money, type Spec, type Vehicle, imagePath } from '../domain'
import References from './References.vue'
import WorkForm from './WorkForm.vue'
import VehicleForm from './VehicleForm.vue'
import DocForm from './DocForm.vue'
const hub = useHub(),
  { t, open } = hub
const { kind, id, origin } = hub.panel!
const el = ref<HTMLDialogElement>()
onMounted(() => el.value!.showModal())
onBeforeUnmount(() => el.value?.close())
const titles = {
  vehicles: t('Vehicle editor', '编辑车型'),
  detail: t('Vehicle details', '车型详情'),
  docs: t('English product brief', '英文产品简报'),
  feedback: t('Feedback', '用户反馈'),
  requirements: t('Requirement', '产品需求'),
  alerts: t('New feedback', '新反馈'),
  sources: t('Data sources', '数据来源'),
  settings: t('Settings', '设置'),
}
const car = computed(() => hub.car(id!))
function field(c: Vehicle, k: Spec) {
  return typeof c[k] === 'boolean'
    ? c[k]
      ? t('Standard', '标配')
      : t('Not standard', '非标配')
    : k === 'price'
      ? money(c.price)
      : hub.term(String(c[k]))
}
const alerts = computed(() => hub.db.feedback.filter((w) => w.stage === 0))
function reset() {
  if (
    confirm(
      t('Replace all local changes with the original demo?', '确认清除本地更改并恢复初始演示数据？'),
    )
  )
    hub.reset()
}
</script>
<template>
  <dialog ref="el" @cancel.prevent="hub.panel = undefined" @click.self="hub.panel = undefined">
    <article>
      <div class="dialog-title">
        <h2>{{ titles[kind] }}</h2>
        <button class="icon" aria-label="Close" @click="hub.panel = undefined"><X /></button>
      </div>
      <WorkForm
        v-if="kind === 'feedback' || kind === 'requirements'"
        :kind="kind"
        :id="id"
        :origin="origin"
      />
      <VehicleForm v-else-if="kind === 'vehicles'" :id="id" />
      <DocForm v-else-if="kind === 'docs'" :id="id" />
      <section v-else-if="kind === 'detail'" class="pad detail">
        <img v-if="car.family" :src="imagePath(car)" alt="AI illustration" />
        <div class="section-title">
          <h2>{{ label(car) }}</h2>
          <button class="link" @click="open('vehicles', id)"><Pencil />{{ t('Edit', '编辑') }}</button>
        </div>
        <p>
          {{
            car.local
              ? t(
                  'Local entry · Unverified. Any links and artwork refer to the original trim only.',
                  '本地条目，未经核验。链接与图片仅对应原始版本。',
                )
              : t(
                  'AU 2023 · AUD before on-road costs · AI illustration',
                  '澳洲 2023 年历史澳元标价，不含上路费 · AI 示意图',
                )
          }}
        </p>
        <References :family="car.family" />
        <div v-for="g in compare([car])" :key="g.name[0]">
          <h3>{{ t(...g.name) }}</h3>
          <div v-for="k in g.keys" :key="k" class="pair">
            <span>{{ t(specs[k][0], specs[k][1]) }}</span
            ><b>{{ field(car, k) }}</b>
          </div>
        </div>
      </section>
      <section v-else-if="kind === 'sources'" class="pad">
        <p>
          {{
            t(
              'Independent portfolio · 2023 Australian list prices in AUD, excluding on-road costs. Historical sample only. Vehicle images are AI illustrations.',
              '独立个人作品 · 2023 年澳洲历史标价，单位为澳元，不含上路费。车辆图片为 AI 示意图。',
            )
          }}
        </p>
        <h3>MG4</h3>
        <References family="mg" />
        <p>
          {{
            t(
              'CarExpert for pricing and equipment. CarsGuide for body dimensions by trim, excluding mirrors.',
              '价格及配置来自 CarExpert，车身尺寸采用 CarsGuide 分版本数据，宽度不含后视镜。',
            )
          }}
        </p>
        <h3>BYD Dolphin</h3>
        <References family="byd" />
        <p>
          {{
            t(
              'Chasing Cars for 2023 prices and trim differences. CarExpert for specifications only, excluding later prices.',
              '2023 年价格及版本差异来自 Chasing Cars。CarExpert 仅用于核对规格，未采用之后的调价。',
            )
          }}
        </p>
        <h3>GWM Ora</h3>
        <References family="ora" />
        <p>
          {{
            t(
              'CarExpert for revised 2023 prices. Australian brochure for features and WLTP range (310 and 420 km).',
              '采用 CarExpert 报道的 2023 年调价。配置及 WLTP 续航（310 和 420 公里）来自澳洲产品手册。',
            )
          }}
        </p>
        <h3>{{ t('Workspace data', '工作区数据') }}</h3>
        <p>
          {{
            t(
              'Feedback, requirements and workflow metrics are simulated. Local edits do not change the market reference sample.',
              '反馈、需求与流程统计均为演示数据。本地编辑不改变市场参考样本。',
            )
          }}
        </p>
      </section>
      <section class="pad" v-else-if="kind === 'settings'">
        <h3>{{ t('Language', '语言') }}</h3>
        <button class="btn" @click="hub.zh = !hub.zh">{{ hub.zh ? 'English' : '简体中文' }}</button>
        <h3>{{ t('Local workspace', '本地工作区') }}</h3>
        <p>
          {{
            t(
              'Changes are saved in this browser only. Reset removes all local edits and restores the demo. Do not enter private information.',
              '编辑仅保存在当前浏览器。重置会清除本地更改并恢复演示数据。请勿录入私人信息。',
            )
          }}
        </p>
        <button class="btn danger" @click="reset">{{ t('Reset demo', '重置演示数据') }}</button>
      </section>
      <section class="pad" v-else>
        <span class="demo">{{ t('Demo data', '演示数据') }}</span>
        <p v-if="!alerts.length">{{ t('No new feedback', '没有新反馈') }}</p>
        <button class="pair" v-for="w in alerts" :key="w.id" @click="open('feedback', w.id)">
          {{ hub.title(w) }}<span :class="w.priority">{{ w.priority }}</span>
        </button>
      </section>
    </article>
  </dialog>
</template>
