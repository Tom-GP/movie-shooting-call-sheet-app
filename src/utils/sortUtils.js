// "HH:mm" strings sort correctly as text. Array sort is stable, so ties keep their order.
export function sortByTime(items, key) {
    return [...items].sort((a, b) => a[key].localeCompare(b[key]))
}
export const sortScenes = (scenes) => sortByTime(scenes, 'time')
export const sortCast = (cast) => sortByTime(cast, 'callTime')