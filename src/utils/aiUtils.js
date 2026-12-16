import { normalizeSceneNumber } from './sceneUtils.js'

export function findDuplicateScenes(parsedScenes = [], existingScenes = []) {
    const existingNumbers = new Set(
        existingScenes.map((scene) => normalizeSceneNumber(scene?.sceneNumber)).filter(Boolean),
    )

    const seen = new Set()
    const duplicates = []

    for (const scene of parsedScenes) {
        const raw = String(scene?.sceneNumber ?? '').trim()
        const normalized = normalizeSceneNumber(raw)
        if (normalized && existingNumbers.has(normalized) && !seen.has(normalized)) {
            seen.add(normalized)
            duplicates.push(raw)
        }
    }

    return duplicates
}
