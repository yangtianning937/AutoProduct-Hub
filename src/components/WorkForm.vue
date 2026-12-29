<script setup lang="ts">
import { ref, computed } from 'vue'
import { useHub } from '../store'
import { label, stages, transition, canMove, type Kind, type Work } from '../domain'
const { kind, id, origin } = defineProps<{ kind: Kind; id?: string; origin?: string }>()
const hub = useHub(),
  { t, term, open } = hub
const items = hub.db[kind],
  old = items.find((w) => w.id === id),
  source = hub.db.feedback.find((w) => w.id === origin)
const linked = hub.db.requirements.find((w) => w.origin === id && id)
const draft = ref<Work>(
  old
    ? { ...old }
    : {
        id: (kind === 'feedback' ? 'FB-' : 'RQ-') + (items.length + 101),
        title: source ? hub.title(source) : '',
        car: source?.car || hub.db.cars[0].id,
        category: source?.category || 'Other',
        priority: source?.priority || 'P1',
        role: source?.role || 'Product',
        stage: 0,
        notes: source?.notes || '',
        origin,
        history: [],
      },
)
const title = ref(hub.title(draft.value))
const now = () => new Date().toISOString()
const valid = computed(() => !!title.value.trim())
function save(convert = false) {
  if (!valid.value) return
  let item = { ...draft.value }
  if (!old || title.value.trim() !== hub.title(old)) {
    item.title = title.value.trim()
    delete item.zh
  }
  if (!old) {
    item.history = [now() + ' · ' + stages[kind][0]]
    items.unshift(item)
  } else {
    if (old.stage !== item.stage)
      item = transition(kind, { ...item, stage: old.stage }, item.stage, now())
    items.splice(items.indexOf(old), 1, item)
  }
  if (convert) open('requirements', undefined, item.id)
  else hub.done()
}
</script>
<template>
  <form class="pad" @submit.prevent="save()">
    <div class="actions">
      <span class="demo">{{ t('Demo data', '演示数据') }}</span
      ><b>{{ draft.id }}</b
      ><button type="button" class="link" v-if="draft.origin" @click="open('feedback', draft.origin)">
        ↗ {{ draft.origin }}
      </button>
    </div>
    <label>{{ t('Title', '标题') }}<input required maxlength="110" v-model="title" /></label>
    <label
      >{{ t('Vehicle', '车型')
      }}<select v-model="draft.car" :disabled="!!linked || !!draft.origin">
        <option v-for="c in hub.db.cars" :key="c.id" :value="c.id">{{ label(c) }}</option>
      </select></label
    >
    <div class="fields">
      <label
        >{{ t('Category', '分类')
        }}<select v-model="draft.category">
          <option
            v-for="s in [
              'Software',
              'Charging',
              'Cabin',
              'Range',
              'Safety',
              'Connectivity',
              'Documentation',
              'Other',
            ]"
            :value="s"
            :key="s"
          >
            {{ term(s) }}
          </option>
        </select></label
      >
      <label
        >{{ t('Priority', '优先级')
        }}<select v-model="draft.priority">
          <option>P0</option>
          <option>P1</option>
          <option>P2</option>
        </select></label
      >
      <label
        >{{ t('Owner', '责任角色')
        }}<select v-model="draft.role">
          <option
            v-for="s in ['Product', 'Software', 'Engineering', 'Marketing', 'Quality']"
            :value="s"
            :key="s"
          >
            {{ term(s) }}
          </option>
        </select></label
      >
      <label
        >{{ t('Status', '状态')
        }}<select v-model="draft.stage" :disabled="!old">
          <option
            v-for="(s, i) in stages[kind]"
            :key="s"
            :value="i"
            :disabled="old && i !== old.stage && !canMove(kind, old.stage, i)"
          >
            {{ term(s) }}
          </option>
        </select></label
      >
    </div>
    <label
      >{{
        kind === 'feedback'
          ? t('Details', '问题描述')
          : t('Description and acceptance criteria', '描述与验收标准')
      }}<textarea maxlength="3000" rows="3" v-model="draft.notes"></textarea>
    </label>
    <details v-if="old">
      <summary>{{ t('Status history', '流转历史') }}</summary>
      <p v-for="(row, i) in old.history" :key="i">
        {{ row.split(' · ')[0] }} · {{ term(row.split(' · ')[1]) }}
      </p>
    </details>
    <div class="form-foot">
      <button v-if="linked" class="link" type="button" @click="open('requirements', linked.id)">
        ↗ {{ linked.id }}
      </button>
      <button
        v-else-if="kind === 'feedback' && id"
        type="button"
        class="link"
        :disabled="!valid"
        @click="save(true)"
      >
        {{ t('Save & create requirement', '保存并转为需求') }}
      </button>
      <button type="submit" class="btn primary" :disabled="!valid">{{ t('Save', '保存') }}</button>
    </div>
  </form>
</template>
