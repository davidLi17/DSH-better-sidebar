import { buildSidechatInheritance as build } from '../src/sidechat-core.ts'
import { hostSidechatSurface } from '../src/sidechat-routes.ts'

export function buildSidechatInheritance(events: Parameters<typeof build>[0], live: Parameters<typeof build>[1] = []) {
  return build(events, live, hostSidechatSurface())
}
