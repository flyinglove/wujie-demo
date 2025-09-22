import WujieVue from 'wujie-vue3'

const registry = new Map()

export function useMicroAppRegistry() {
  function registerApp(options) {
    if (!options?.name) {
      throw new Error('Micro app config requires a unique name')
    }

    const existing = registry.get(options.name)
    if (existing) {
      registry.set(options.name, { ...existing, ...options })
      return registry.get(options.name)
    }

    WujieVue.setupApp(options)
    registry.set(options.name, options)
    return options
  }

  function getAppConfig(name, factory) {
    if (!registry.has(name) && factory) {
      const config = factory()
      if (config) {
        registerApp({ name, ...config })
      }
    }
    return () => registry.get(name)
  }

  function preload(name, override = {}) {
    const config = registerApp({ name, ...override })
    if (config) {
      WujieVue.preloadApp({ name, ...config })
    }
  }

  return {
    registerApp,
    preload,
    getAppConfig,
  }
}
