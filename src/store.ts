import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { initial } from './data/demo'
import vehicles from './data/vehicles.json'
import { terms, type Work, type Kind } from './domain'
type Panel = Kind | 'vehicles' | 'docs' | 'sources' | 'settings' | 'alerts' | 'detail'
const key = 'auto-product-hub:v1'
export const useHub = defineStore('hub', () => {
  const error = ref(false)
  const db = ref(initial())
  const zh = ref(false)
  try {
    const raw = localStorage.getItem(key)
    if (raw) {
      const saved = JSON.parse(raw)
      if (!Object.keys(db.value).every((k) => Array.isArray(saved.db[k]))) throw Error()
      // Missing references would leave the dashboard or editor without a vehicle.
      const rows: ReturnType<typeof initial> = saved.db
      const ids = new Set(rows.cars.map((c) => c.id))
      if (
        vehicles.some((c) => !ids.has(c.id)) ||
        !rows.cars.some((c) => c.family) ||
        !rows.requirements.length ||
        [...rows.feedback, ...rows.requirements, ...rows.docs].some((item) => !ids.has(item.car))
      ) {
        throw Error('Incomplete workspace')
      }
      db.value = rows
      zh.value = !!saved.zh
    }
  } catch {
    error.value = true
  }
  watch(
    [zh, db],
    () => {
      try {
        localStorage.setItem(key, JSON.stringify({ db: db.value, zh: zh.value }))
        error.value = false
      } catch {
        error.value = true
      }
    },
    { deep: true },
  )
  const t = (en: string, cn: string) => (zh.value ? cn : en)
  const term = (word: string) => (zh.value ? terms[word] || word : word)
  const title = (w: Work) => (zh.value && w.zh ? w.zh : w.title)
  const panel = ref<{ kind: Panel; id?: string; origin?: string }>()
  const open = (kind: Panel, id?: string, origin?: string) => {
    panel.value = { kind, id, origin }
  }
  const car = (id: string) => db.value.cars.find((c) => c.id === id)!
  const notice = ref('')
  let timer: number
  function done() {
    panel.value = undefined
    notice.value = t('Saved locally', '已保存到当前浏览器')
    clearTimeout(timer)
    timer = window.setTimeout(() => (notice.value = ''), 2300)
  }
  return {
    zh,
    t,
    term,
    title,
    db,
    error,
    open,
    panel,
    car,
    done,
    notice,
    reset: () => {
      db.value = initial()
      done()
    },
  }
})
