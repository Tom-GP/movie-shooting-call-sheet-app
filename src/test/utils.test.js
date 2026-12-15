import { describe, expect, it } from 'vitest'
import { sortCast, sortScenes } from '../utils/sortUtils.js'
import { emptyCallSheet, loadCallSheet, saveCallSheet, STORAGE_KEY } from '../utils/storage.js'
import { formatTime } from '../utils/timeUtils.js'

describe('sorting', () => {
    it('orders scenes by time without changing the original', () => {
        const scenes = [{ id: 'b', time: '14:00' }, { id: 'a', time: '08:00' }]
        expect(sortScenes(scenes).map((s) => s.id)).toEqual(['a', 'b'])
        expect(scenes[0].id).toBe('b')
    })
    it('orders cast by call time and keeps ties stable', () => {
        const cast = [{ id: 1, callTime: '09:00' }, { id: 2, callTime: '07:00' }, { id: 3, callTime: '09:00' }]
        expect(sortCast(cast).map((c) => c.id)).toEqual([2, 1, 3])
    })
})

describe('storage', () => {
    it('saves and restores a call sheet', () => {
        const data = { ...emptyCallSheet(), location: 'Kochi' }
        saveCallSheet(data)
        expect(loadCallSheet()).toEqual(data)
    })
    it('falls back to empty data on invalid JSON', () => {
        localStorage.setItem(STORAGE_KEY, '{bad')
        expect(loadCallSheet()).toEqual(emptyCallSheet())
    })
})

// Change describe.skip to describe after implementing formatTime().
describe.skip('formatTime (manual task)', () => {
    it.each([['08:00', '8:00 AM'], ['12:00', '12:00 PM'], ['14:30', '2:30 PM'], ['00:15', '12:15 AM'], ['23:59', '11:59 PM']])(
        '%s becomes %s',
        (input, expected) => expect(formatTime(input)).toBe(expected),
    )
})