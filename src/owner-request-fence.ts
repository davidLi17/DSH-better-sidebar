import type { SidebarConnectionService, SidebarRequestFence } from './context-types.ts'

/** Accept only an active owner peer on 0.3; keep the old host's own check on 0.2. */
export function ownerRequestFence(connectionOf: () => Pick<SidebarConnectionService, 'requestRejection'> | undefined): SidebarRequestFence {
  return (req, peer) => {
    if (peer !== undefined) return peer.principal?.kind === 'owner' && peer.signal?.aborted === false
    try {
      const connection = connectionOf()
      return typeof connection?.requestRejection === 'function' && connection.requestRejection(req) === undefined
    } catch {
      return false
    }
  }
}
