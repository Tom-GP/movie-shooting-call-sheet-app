import { upsertScene } from './sceneUtils.js'

export const STORAGE_KEY = 'callsheet-data'

export const emptyCallSheet = () => ({ date: '', location: '', generalCallTime: '', scenes: [], cast: [] })

const text = (value) => (typeof value === 'string' ? value : '')

// Keeps only entries that have an id and every expected text field.
const list = (value, fields) =>
    Array.isArray(value) ? value.filter((item) => ['id', ...fields].every((f) => typeof item?.[f] === 'string')) : []

export function loadCallSheet() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
        return {
            date: text(saved?.date),
            location: text(saved?.location),
            generalCallTime: text(saved?.generalCallTime),
            scenes: list(saved?.scenes, ['sceneNumber', 'description', 'time']).reduce(upsertScene, []),
            cast: list(saved?.cast, ['name', 'character', 'callTime']),
        }
    } catch {
        return emptyCallSheet()
    }
}

export function saveCallSheet(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
        // Storage is full or blocked: the app keeps working without saving.
    }
}