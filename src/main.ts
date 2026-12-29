import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHashHistory } from 'vue-router'
import '@fontsource-variable/inter/index.css'
import './style.css'
import App from './App.vue'
import Dashboard from './views/Dashboard.vue'
import Vehicles from './views/Vehicles.vue'
import Comparison from './views/Comparison.vue'
import Documents from './views/Documents.vue'
import WorkList from './views/WorkList.vue'
import Market from './views/Market.vue'

const router = createRouter({
  history: createWebHashHistory(),
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    { path: '/', component: Dashboard },
    { path: '/vehicles', component: Vehicles },
    { path: '/comparison', component: Comparison },
    { path: '/documents', component: Documents },
    { path: '/feedback', component: WorkList, props: { kind: 'feedback' } },
    { path: '/requirements', component: WorkList, props: { kind: 'requirements' } },
    { path: '/market', component: Market },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
createApp(App).use(createPinia()).use(router).mount('#app')
