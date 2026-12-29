<script setup lang="ts">
import { ref } from 'vue'
import { useHub } from '../store'
import { specs, type Vehicle } from '../domain'
const { id } = defineProps<{ id?: string }>()
const hub = useHub(),
  { t } = hub
const draft = ref<Vehicle>(
  id
    ? { ...hub.car(id) }
    : {
        id: 'LOCAL-' + (hub.db.cars.length + 1),
        family: '',
        brand: '',
        model: '',
        trim: '',
        price: 0,
        range: 0,
        power: 0,
        battery: 0,
        length: 0,
        width: 0,
        height: 0,
        screen: 0,
        blind: false,
        panorama: false,
        aeb: false,
        acc: false,
        carplay: false,
        type: 'BEV',
        drive: 'FWD',
      },
)
const numeric = ['price', 'range', 'power', 'battery', 'length', 'width', 'height', 'screen'] as const
const flags = ['panorama', 'aeb', 'blind', 'carplay', 'acc'] as const
const error = ref('')
function save() {
  const c = draft.value
  const identity = (v: Vehicle) => [v.brand, v.model, v.trim].join('|').toLowerCase()
  if (!c.brand || !c.model || !c.trim) {
    error.value = t('Complete all names.', '请填写完整名称。')
    return
  }
  if (hub.db.cars.some((v) => v.id !== c.id && identity(v) === identity(c))) {
    error.value = t('This variant exists.', '品牌、车型与版本重复。')
    return
  }
  c.local = true
  if (id) Object.assign(hub.car(id), c)
  else hub.db.cars.push(c)
  hub.done()
}
</script>
<template>
  <form class="pad" @submit.prevent="save">
    <p>
      {{
        t(
          'Local draft · Use AUD before on-road costs and WLTP range. Existing product briefs retain their original text.',
          '本地草稿 · 请使用不含上路费的澳元标价及 WLTP 续航。已有产品简报保留原文。',
        )
      }}
    </p>
    <div class="fields">
      <label>{{ t('Brand', '品牌') }}<input v-model.trim="draft.brand" required maxlength="30" /></label>
      <label>{{ t('Model', '车型') }}<input v-model.trim="draft.model" required maxlength="35" /></label>
      <label
        >{{ t('Variant', '版本') }}<input v-model.trim="draft.trim" required maxlength="50"
      /></label>
      <label
        >{{ t('Powertrain', '动力类型')
        }}<select v-model="draft.type">
          <option>BEV</option>
          <option>PHEV</option>
          <option>HEV</option>
        </select></label
      >
      <label
        >{{ t('Drive', '驱动方式')
        }}<select v-model="draft.drive">
          <option>RWD</option>
          <option>FWD</option>
          <option>AWD</option>
        </select></label
      >
      <label v-for="k in numeric" :key="k"
        >{{ t(specs[k][0], specs[k][1])
        }}<input
          type="number"
          required
          v-model.number="draft[k]"
          :min="['battery', 'screen'].includes(k) ? 0.01 : 1"
          :step="['battery', 'screen'].includes(k) ? 0.01 : 1"
          max="99999999"
      /></label>
    </div>
    <div class="fields">
      <label v-for="k in flags" class="check" :key="k"
        ><input type="checkbox" v-model="draft[k]" />{{ t(specs[k][0], specs[k][1]) }}</label
      >
    </div>
    <p v-if="error" class="warning">{{ error }}</p>
    <div class="form-foot">
      <button type="submit" class="btn primary">{{ t('Save', '保存') }}</button>
    </div>
  </form>
</template>
