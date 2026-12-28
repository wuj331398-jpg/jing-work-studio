import { componentRegistry } from "./quartz/components/registry"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"

// Keep the four right-sidebar modules and IC study sub-modules in an explicit, stable order
componentRegistry.setOptionOverrides("@quartz-community/explorer", {
  sortFn: (
    a: { isFolder: boolean; displayName: string },
    b: { isFolder: boolean; displayName: string },
  ) => {
    const order = [
      "学习记录",
      "数字IC前端设计",
      "验证",
      "工作进度",
      "个人生活",
      "兴趣爱好",
    ]
    if (a.isFolder && b.isFolder) {
      const ia = order.indexOf(a.displayName)
      const ib = order.indexOf(b.displayName)
      if (ia !== -1 && ib !== -1) return ia - ib
      if (ia !== -1) return -1
      if (ib !== -1) return 1
    }
    if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1
    return a.displayName.localeCompare(b.displayName, "zh-CN", {
      numeric: true,
      sensitivity: "base",
    })
  },
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
