// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest'
import handler from '../../api/parse-scenes.js'

const create = vi.hoisted(() => vi.fn())
vi.mock('@google/genai', () => ({ GoogleGenAI: class { interactions = { create } } }))

async function call(text, method = 'POST') {
    const res = { status: vi.fn(() => res), json: vi.fn() }
    await handler({ method, body: { text } }, res)
    return [res.status.mock.calls[0][0], res.json.mock.calls[0][0]]
}

describe('parse-scenes endpoint', () => {
    beforeEach(() => {
        create.mockReset()
        vi.stubEnv('GEMINI_API_KEY', 'test-key')
    })
    it('checks method and input', async () => {
        expect((await call('a', 'GET'))[0]).toBe(405)
        expect((await call('  '))[0]).toBe(400)
        expect((await call('a'.repeat(5001)))[0]).toBe(413)
        expect(create).not.toHaveBeenCalled()
    })
    it('reports a missing key', async () => {
        vi.stubEnv('GEMINI_API_KEY', '')
        expect((await call('Scene 1'))[0]).toBe(503)
    })
    it('clears a bad time and warns', async () => {
        create.mockResolvedValue({ output_text: '{"scenes":[{"sceneNumber":"1","description":"Office","time":"8am"}],"warnings":[]}' })
        const [status, body] = await call('Scene 1')
        expect(status).toBe(200)
        expect(body.scenes[0].time).toBe('')
        expect(body.warnings).toHaveLength(1)
    })
    it.each([[429, 429], [403, 502], [404, 502]])('maps Gemini %i errors', async (from, to) => {
        create.mockRejectedValue(Object.assign(new Error('secret detail'), { status: from }))
        const [status, body] = await call('Scene 1')
        expect(status).toBe(to)
        expect(body.error).not.toContain('secret')
    })
    it('rejects invalid JSON from the model', async () => {
        create.mockResolvedValue({ output_text: 'not json' })
        expect((await call('Scene 1'))[0]).toBe(502)
    })
})