export async function parseScenes(text, signal) {
    let response
    try {
        response = await fetch('/api/parse-scenes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text }),
            signal,
        })
    } catch {
        throw new Error('Network error. Check your connection and try again.')
    }
    const data = await response.json().catch(() => null)
    if (!response.ok) throw new Error(data?.error || 'The AI service is unavailable.')
    const valid =
        Array.isArray(data?.scenes) &&
        Array.isArray(data?.warnings) &&
        data.scenes.every((s) => ['sceneNumber', 'description', 'time'].every((f) => typeof s?.[f] === 'string'))
    if (!valid) throw new Error('The AI service returned an invalid response.')
    return data
}