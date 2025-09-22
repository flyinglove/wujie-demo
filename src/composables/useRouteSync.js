import { onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import WujieVue from 'wujie-vue3'

export function useRouteSync(appIdRef) {
  const route = useRoute()
  const router = useRouter()

  function handleSubAppNavigation(url) {
    if (!appIdRef.value) return
    const targetPath = url.startsWith('/') ? url : `/${url}`
    const fullPath = `/${appIdRef.value}${targetPath}`
    if (route.fullPath !== fullPath) {
      router.replace(fullPath)
    }
  }

  onMounted(() => {
    const channel = `${appIdRef.value}:subRouteChange`
    WujieVue.bus.$on(channel, handleSubAppNavigation)
  })

  onBeforeUnmount(() => {
    const channel = `${appIdRef.value}:subRouteChange`
    WujieVue.bus.$off(channel, handleSubAppNavigation)
  })

  watch(
    () => route.fullPath,
    () => {
      if (!appIdRef.value) return
      const [, appId, ...rest] = route.fullPath.split('/')
      if (appId !== appIdRef.value) return
      const microPath = rest.length ? `/${rest.join('/')}` : '/'
      WujieVue.bus.$emit(`${appIdRef.value}:hostRouteChange`, microPath)
    },
    { immediate: true }
  )
}
