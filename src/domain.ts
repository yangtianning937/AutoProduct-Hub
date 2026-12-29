import vehicles from './data/vehicles.json'
export type Vehicle = (typeof vehicles)[number] & { local?: boolean }
export type LocaleText = [string, string]
export const stages = {
  feedback: ['New', 'Reviewing', 'Resolved'],
  requirements: ['Backlog', 'In progress', 'In review', 'Completed'],
} as const
export type Kind = keyof typeof stages
export type Work = {
  id: string
  car: string
  title: string
  zh?: string
  notes: string
  role: string
  category: string
  priority: string
  stage: number
  origin?: string
  history: string[]
}
export type Revision = {
  car: string
  title: string
  copy: string
  points: string
  date: string
  version: number
}
export const terms: Record<string, string> = {
  New: '新反馈',
  Reviewing: '处理中',
  Resolved: '已解决',
  Backlog: '待排期',
  'In progress': '开发中',
  'In review': '验收中',
  Completed: '已完成',
  Software: '软件',
  Product: '产品',
  Engineering: '工程',
  Quality: '质量',
  Marketing: '市场',
  Charging: '充电',
  Cabin: '座舱',
  Range: '续航',
  Safety: '安全',
  Connectivity: '互联',
  Documentation: '资料',
  Other: '其他',
  BEV: '纯电',
  PHEV: '插电混动',
  HEV: '混合动力',
  FWD: '前驱',
  RWD: '后驱',
  AWD: '四驱',
}
export const specs = {
  type: ['Powertrain', '动力类型'],
  drive: ['Drive', '驱动方式'],
  price: ['Price (AUD)', '售价（澳元）'],
  range: ['WLTP (km)', 'WLTP 续航 (km)'],
  power: ['Motor (kW)', '电机功率 (kW)'],
  battery: ['Battery (kWh)', '电池容量 (kWh)'],
  length: ['Length (mm)', '车长 (mm)'],
  width: ['Width (mm)', '车宽 (mm)'],
  height: ['Height (mm)', '车高 (mm)'],
  panorama: ['360° camera', '360° 环视'],
  aeb: ['Emergency braking', '自动紧急制动'],
  blind: ['Blind spot monitor', '盲区监测'],
  screen: ['Touchscreen (in)', '中控屏 (英寸)'],
  carplay: ['Apple CarPlay', '苹果 CarPlay'],
  acc: ['Adaptive cruise', '自适应巡航'],
} as const
export type Spec = keyof typeof specs
export const groups: { name: LocaleText; keys: Spec[] }[] = [
  {
    name: ['Specifications', '基本参数'],
    keys: ['price', 'type', 'drive', 'range', 'power', 'battery', 'length', 'width', 'height'],
  },
  { name: ['Features', '功能配置'], keys: ['panorama'] },
  { name: ['Safety', '安全配置'], keys: ['aeb', 'blind'] },
  { name: ['Smart cockpit', '智能座舱'], keys: ['screen', 'carplay'] },
  { name: ['Driver assistance', '驾驶辅助'], keys: ['acc'] },
]
export function compare(cars: Vehicle[], differences = false) {
  return groups
    .map((group) => ({
      ...group,
      keys: group.keys.filter((k) => !differences || new Set(cars.map((c) => c[k])).size > 1),
    }))
    .filter((g) => g.keys.length)
}
export const money = (n: number) => '$' + n.toLocaleString('en-AU')
export const nameOf = (c: Vehicle) =>
  c.model.toLowerCase().startsWith(c.brand.toLowerCase()) ? c.model : c.brand + ' ' + c.model
export const label = (c: Vehicle) => nameOf(c) + ' ' + c.trim
export const imagePath = (c: Vehicle) => './images/' + c.family + '.jpg'
export function ordered(items: Work[]) {
  return [...items].sort(
    (a, b) =>
      a.priority.localeCompare(b.priority) || a.id.localeCompare(b.id, undefined, { numeric: true }),
  )
}
export function canMove(kind: Kind, stage: number, next: number) {
  return (
    Number.isInteger(next) &&
    Number.isInteger(stage) &&
    Math.min(stage, next) >= 0 &&
    Math.max(stage, next) < stages[kind].length &&
    Math.abs(next - stage) === 1
  )
}
export function transition(kind: Kind, item: Work, next: number, at: string): Work {
  if (!canMove(kind, item.stage, next)) throw new Error('Invalid transition')
  return { ...item, stage: next, history: [...item.history, at + ' · ' + stages[kind][next]] }
}
export function csv(rows: (string | number | boolean)[][]) {
  return (
    '\ufeff' +
    rows
      .map((row) =>
        row
          .map((value) => {
            let s = String(value)
            if (/^\s*[=+@-]|^[\t\r\n]/.test(s)) s = "'" + s
            return '"' + s.replaceAll('"', '""') + '"'
          })
          .join(','),
      )
      .join('\r\n')
  )
}
export function download(rows: Parameters<typeof csv>[0], file: string) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([csv(rows)], { type: 'text/csv;charset=utf-8' }))
  link.download = 'AutoProduct-' + file + '.csv'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}
