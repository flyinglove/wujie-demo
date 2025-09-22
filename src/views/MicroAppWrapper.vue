<template>
  <div class="micro-app-wrapper">
    <component :is="microAppComponent" v-bind="microAppProps" />
  </div>
</template>

<script setup>
import { computed, watch, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import WujieVue from 'wujie-vue3'

import { useMenuStore } from '../stores/menu'
import { useMicroAppRegistry } from '../stores/microAppRegistry'
import { useRouteSync } from '../composables/useRouteSync'

const route = useRoute()
const router = useRouter()
const menuStore = useMenuStore()
const { getAppConfig } = useMicroAppRegistry()

const microAppComponent = WujieVue

const microAppProps = computed(() => {
  const { appId, pathMatch } = route.params
  const menuItem = menuStore.findMenuByAppId(appId)
  return {
    name: appId,
    url: menuItem?.entry ?? '',
    sync: true,
    alive: true,
    props: {
      basePath: menuItem?.route,
    },
    prefix: menuItem?.prefix || {},
    loading: null,
  }
})

watch(
  () => route.params.appId,
  (appId) => {
    if (appId) {
      WujieVue.setupApp(
        getAppConfig(appId, () => microAppProps.value)
      )
    }
  },
  { immediate: true }
)

const appIdRef = computed(() => route.params.appId)

useRouteSync(appIdRef)
</script>

<style scoped>
.micro-app-wrapper {
  width: 100%;
  height: 100%;
}
</style>
