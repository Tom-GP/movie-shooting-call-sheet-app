import { describe, expect, it } from 'vitest'
import { upsertScene } from '../utils/sceneUtils.js'

describe('upsertScene', () => {
    it('adds a new scene when the scene number does not exist', () => {
        const initial = [{ id: '1', sceneNumber: '1', time: '08:00', description: 'Office' }]
        const next = upsertScene(initial, { id: '2', sceneNumber: '2', time: '09:00', description: 'Cafe' })
        expect(next).toHaveLength(2)
        expect(next[1]).toEqual({ id: '2', sceneNumber: '2', time: '09:00', description: 'Cafe' })
    })

    it('updates the existing scene in place ignoring case and extra spaces', () => {
        const initial = [{ id: '1', sceneNumber: '12A', time: '08:00', description: 'Old' }]
        const next = upsertScene(initial, { id: '2', sceneNumber: ' 12a ', time: '10:30', description: 'Updated' })
        expect(next).toEqual([{ id: '1', sceneNumber: '12a', time: '10:30', description: 'Updated' }])
    })

    it('collapses any pre-existing duplicates when updating', () => {
        const initial = [
            { id: '1', sceneNumber: '4', time: '11:19', description: 'dsjhd k' },
            { id: '2', sceneNumber: '4', time: '11:20', description: 'airport' },
            { id: '3', sceneNumber: '1', time: '19:30', description: 'Hotel Scene' },
        ]
        const next = upsertScene(initial, { id: '4', sceneNumber: '4', time: '13:56', description: 'airport' })
        expect(next).toEqual([
            { id: '1', sceneNumber: '4', time: '13:56', description: 'airport' },
            { id: '3', sceneNumber: '1', time: '19:30', description: 'Hotel Scene' },
        ])
    })
})
