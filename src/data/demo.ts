import type { Kind, Work, Revision, Vehicle } from '../domain'
import { label, stages } from '../domain'
import vehicles from './vehicles.json'
// All workflow records are fictional. No survey or customer records are imported.
const feedback = [
  ['CarPlay reconnect delay', 'CarPlay 重连延迟', 0, 'Connectivity', 'P1', 1, 'Software'],
  ['Charging status visibility', '充电状态不够醒目', 1, 'Charging', 'P0', 0, 'Product'],
  ['Range estimate in cold weather', '低温下的续航预估', 2, 'Range', 'P1', 1, 'Engineering'],
  ['Voice control language options', '语音控制语言选项', 6, 'Cabin', 'P2', 2, 'Product'],
  ['Owner guide search', '车主手册搜索', 3, 'Documentation', 'P2', 0, 'Marketing'],
  ['Screen brightness at night', '夜间屏幕亮度', 7, 'Cabin', 'P1', 0, 'Software'],
  ['Charge limit reminder', '充电上限提醒', 4, 'Charging', 'P2', 2, 'Product'],
  ['Pairing instructions', '配对说明', 5, 'Connectivity', 'P1', 1, 'Marketing'],
  ['Alert icon clarity', '提醒图标辨识度', 1, 'Safety', 'P0', 1, 'Quality'],
  ['Quick access to trip data', '快速查看行程数据', 3, 'Cabin', 'P2', 0, 'Product'],
  ['Home charging FAQ', '家充常见问题', 7, 'Documentation', 'P2', 2, 'Marketing'],
  ['Bluetooth device order', '蓝牙设备排序', 0, 'Connectivity', 'P2', 0, 'Software'],
] as const
const requirements = [
  ['Improve charging indicators', '优化充电指示', 1, 'Charging', 'P0', 1, 'Product'],
  ['Review safety alert icons', '复核安全提示图标', 1, 'Safety', 'P0', 2, 'Quality'],
  ['Optimise CarPlay pairing', '优化 CarPlay 配对', 0, 'Connectivity', 'P1', 1, 'Software'],
  ['Explain winter range', '补充冬季续航说明', 2, 'Range', 'P1', 0, 'Marketing'],
  ['Add a night mode shortcut', '新增夜间模式快捷键', 7, 'Cabin', 'P1', 1, 'Software'],
  ['Localise voice prompts', '本地化语音提示', 6, 'Cabin', 'P2', 3, 'Product'],
  ['Add a manual index', '增加手册索引', 3, 'Documentation', 'P2', 0, 'Marketing'],
  ['Document the charge limit', '编写充电上限说明', 4, 'Charging', 'P2', 3, 'Marketing'],
  ['Review pairing guide', '审核配对指南', 5, 'Connectivity', 'P1', 2, 'Quality'],
  ['Prototype trip card', '设计行程卡片原型', 3, 'Cabin', 'P2', 0, 'Product'],
  ['Publish home charging FAQ', '发布家充问答', 7, 'Documentation', 'P2', 3, 'Marketing'],
  ['Specify Bluetooth ordering', '定义蓝牙排序规则', 0, 'Connectivity', 'P2', 1, 'Engineering'],
] as const
// A missing origin represents an independently submitted requirement.
const origins = [undefined, 109, undefined, 103, 106, 104, 105, 107, 108, 110, 111, 112]
const notes: Record<string, string> = {
  'FB-101':
    'Demo scenario: After a short stop, a paired phone takes several attempts to reconnect. Record the phone model, OS and cable used before triage.',
  'FB-102':
    'Demo scenario: From outside the car, a driver cannot easily tell whether charging has started or is waiting for a timer.',
  'FB-103':
    'Demo scenario: A first-time EV owner asks why the dashboard estimate changes on cold mornings. No measured range is available.',
  'RQ-101':
    'Show charging, scheduled and stopped states using both text and an icon. Acceptance: each simulated state has a distinct label in English and Chinese, including when colour is unavailable.',
  'RQ-102':
    'Review the alert legend with the quality team. Acceptance: every icon in the demo set has one unambiguous label and a matching guide entry.',
  'RQ-103':
    'Document the reconnect sequence for a previously paired test phone. Acceptance: a tester can reproduce the flow and record time to connection and any error message.',
}
function seed(kind: Kind): Work[] {
  return (kind === 'feedback' ? feedback : requirements).map(
    ([title, zh, index, category, priority, stage, role], i) => ({
      origin: kind === 'requirements' && origins[i] ? 'FB-' + origins[i] : undefined,
      id: (kind === 'feedback' ? 'FB-' : 'RQ-') + (101 + i),
      title,
      zh,
      car: vehicles[index].id,
      notes: notes[(kind === 'feedback' ? 'FB-' : 'RQ-') + (101 + i)] || '',
      category,
      priority,
      stage,
      role,
      history: ['Demo · ' + stages[kind][stage]],
    }),
  )
}
export function initial() {
  const cars: Vehicle[] = structuredClone(vehicles)
  const docs: Revision[] = cars.map((c) => ({
    car: c.id,
    title: label(c) + ' | AU product brief',
    copy:
      label(c) +
      ' pairs a ' +
      c.power +
      ' kW motor with a ' +
      c.battery +
      ' kWh battery. Its rated WLTP range is ' +
      c.range +
      ' km. Actual range varies with conditions.',
    points: [
      c.drive === 'RWD' ? 'Rear-wheel drive' : 'Front-wheel drive',
      c.screen + '-inch touchscreen with Apple CarPlay',
      c.panorama ? '360° camera' : 'Adaptive cruise control',
    ].join('\n'),
    date: 'Demo',
    version: 1,
  }))
  return { cars, docs, feedback: seed('feedback'), requirements: seed('requirements') }
}
