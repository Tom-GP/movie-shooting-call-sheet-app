export function findDuplicateScenes(parsedScenes = [], existingScenes = []) {
    const normalize = (value) => String(value ?? '').trim().toLowerCase()
    const existingNumbers = new Set(
        existingScenes.map((scene) => normalize(scene?.sceneNumber)).filter(Boolean),
    )

    const seen = new Set()
    const duplicates = []

    for (const scene of parsedScenes) {
        const raw = String(scene?.sceneNumber ?? '').trim()
        const normalized = raw.toLowerCase()
        if (normalized && existingNumbers.has(normalized) && !seen.has(normalized)) {
            seen.add(normalized)
            duplicates.push(raw)
        }
    }

    return duplicates
}
