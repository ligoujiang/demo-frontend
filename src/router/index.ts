import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/views/layout/index.vue'),
      redirect: '/employee/manage',
      children: [
        {
          // 员工管理
          path: '/employee/manage',
          component: () => import('@/views/employee/index.vue'),
        },
        {
          // 设置
          path: '/system',
          component: () => import('@/views/system/index.vue'),
        },
      ],
    },
  ],
})

export default router
