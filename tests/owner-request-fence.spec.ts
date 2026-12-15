import { describe, expect, it } from 'vitest'
import type { SidebarHttpRequest } from '../src/context-types.ts'
import { ownerRequestFence } from '../src/owner-request-fence.ts'

const request: SidebarHttpRequest = { headers: { origin: 'https://example.invalid' }, async *[Symbol.asyncIterator]() {} }
describe('sidebar host admission', () => {
  it('recognizes an active authenticated owner, not an anonymous, remote or revoked peer', () => {
    const fence = ownerRequestFence(() => undefined)
    expect(fence(request)).toBe(false)
    expect(fence(request, {principal: {kind: 'owner'}, signal: new AbortController().signal})).toBe(true)
    expect(fence(request, {principal: {kind: 'guest'}, signal: new AbortController().signal})).toBe(false)
    expect(fence(request, {principal: {kind: 'owner'}, signal: AbortSignal.abort()})).toBe(false)
    expect(fence(request, {principal: {kind: 'owner'}})).toBe(false)
  })
  it('keeps legacy host validation and never uses it to override a modern peer denial', () => {
    const trusted = ownerRequestFence(() => ({requestRejection: () => undefined}))
    expect(trusted(request)).toBe(true)
    expect(trusted(request, {principal: {kind: 'guest'}, signal: new AbortController().signal})).toBe(false)
    expect(ownerRequestFence(() => ({requestRejection: () => 403}))(request)).toBe(false)
    expect(ownerRequestFence(() => { throw new Error('no service') })(request)).toBe(false)
  })
})
