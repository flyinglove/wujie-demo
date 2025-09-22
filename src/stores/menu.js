import { defineStore } from 'pinia'
import { ref } from 'vue'

// TODO: replace with real request to configuration platform
const mockMenuData = [
  {
    key: 'app1',
    label: '子应用一',
    route: '/app1',
    entry: 'http://localhost:5174',
    icon: null,
    prefix: {},
  },
  {
    key: 'app2',
    label: '子应用二',
    route: '/app2',
    entry: 'http://localhost:5175',
    icon: null,
    prefix: {},
  },
]

export const useMenuStore = defineStore('menu', () => {
  const menus = ref([])
  const loading = ref(false)

  async function fetchMenus() {
    if (loading.value || menus.value.length) return
    loading.value = true
    try {
      // Simulate async request
      await new Promise((resolve) => setTimeout(resolve, 100))
      menus.value = mockMenuData
    } finally {
      loading.value = false
    }
  }

  function findMenuByAppId(appId) {
    return menus.value.find((item) => item.key === appId)
  }

  return {
    menus,
    loading,
    fetchMenus,
    findMenuByAppId,
  }
})
