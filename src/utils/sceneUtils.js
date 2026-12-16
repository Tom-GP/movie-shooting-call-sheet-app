/** Normalize a scene number for case- and whitespace-insensitive matching. */
export const normalizeSceneNumber = (value) => String(value ?? '').trim().toLowerCase()

/**
 * Insert a scene or update the existing scene matching its normalized sceneNumber.
 * Any pre-existing duplicates of that sceneNumber are collapsed into the updated entry.
 */
export function upsertScene(scenes, nextScene) {
    const trimmedNumber = String(nextScene?.sceneNumber ?? '').trim()
    const target = normalizeSceneNumber(trimmedNumber)
    if (!target) return [...scenes, nextScene]

    const normalizedNext = { ...nextScene, sceneNumber: trimmedNumber }
    let updated = false
    const result = []
    for (const scene of scenes) {
        if (normalizeSceneNumber(scene?.sceneNumber) === target) {
            if (!updated) {
                result.push({ ...scene, ...normalizedNext, id: scene.id })
                updated = true
            }
        } else {
            result.push(scene)
        }
    }
    return updated ? result : [...scenes, normalizedNext]
}
