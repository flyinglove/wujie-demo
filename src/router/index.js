import { createRouter, createWebHistory } from 'vue-router'

import DefaultLayout from '../layouts/DefaultLayout.vue'
import MicroAppWrapper from '../views/MicroAppWrapper.vue'

const routes = [
  {
    path: '/',
    component: DefaultLayout,
    redirect: '/app1',
    children: [
      {
        path: ':appId',
        name: 'micro-app-root',
        component: MicroAppWrapper,
        props: true,
      },
      {
        path: ':appId/:pathMatch(.*)*',
        name: 'micro-app',
        component: MicroAppWrapper,
        props: true,
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
