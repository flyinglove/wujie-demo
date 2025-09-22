<template>
  <el-container class="app-shell">
    <el-aside width="220px">
      <el-menu
        :default-active="activeMenu"
        class="app-menu"
        router
        @select="handleSelect"
      >
        <el-menu-item
          v-for="item in menuItems"
          :key="item.key"
          :index="item.route"
        >
          <el-icon v-if="item.icon">
            <component :is="item.icon" />
          </el-icon>
          <span>{{ item.label }}</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="app-header">
        <h2>{{ currentPage?.label ?? '微前端基座' }}</h2>
      </el-header>
      <el-main>
        <router-view v-slot="{ Component, route }">
          <transition name="fade" mode="out-in">
            <component :is="Component" v-bind="route.params" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

import { useMenuStore } from '../stores/menu'

const router = useRouter()
const route = useRoute()
const menuStore = useMenuStore()

const menuItems = computed(() => menuStore.menus)
const activeMenu = ref('')

const currentPage = computed(() =>
  menuItems.value.find((item) => item.route === activeMenu.value)
)

function syncActiveMenuByRoute(targetRoute) {
  const path = `/${targetRoute.params.appId}`
  activeMenu.value = path
}

function handleSelect(routePath) {
  if (route.path !== routePath) {
    router.push(routePath)
  }
}

watch(
  () => route.fullPath,
  () => syncActiveMenuByRoute(route),
  { immediate: true }
)

watch(
  () => menuItems.value.length,
  (length) => {
    if (length > 0 && !activeMenu.value) {
      syncActiveMenuByRoute(route)
    }
  }
)

menuStore.fetchMenus()
</script>

<style scoped>
.app-shell {
  height: 100vh;
}

.app-menu {
  border-right: none;
}

.app-header {
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-bottom: 1px solid #dcdfe6;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
