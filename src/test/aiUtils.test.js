import { describe, expect, it } from 'vitest'
import { findDuplicateScenes } from '../utils/aiUtils.js'

const list = (...numbers) => numbers.map((sceneNumber) => ({ sceneNumber }))

describe('findDuplicateScenes (manual task)', () => {
    it('returns numbers that already exist', () => {
        expect(findDuplicateScenes(list('1', '2', '3'), list('2', '3'))).toEqual(['2', '3'])
    })
    it('ignores letter case and extra spaces', () => {
        expect(findDuplicateScenes(list('12a'), list(' 12A '))).toEqual(['12a'])
    })
    it('returns nothing when there is no match', () => {
        expect(findDuplicateScenes(list('4', ''), list('1'))).toEqual([])
    })
})