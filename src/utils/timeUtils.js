export function formatTime(time) {
    if (typeof time !== 'string' || !/^\d{2}:\d{2}$/.test(time)) return time

    const [hoursStr, minutes] = time.split(':')
    const hours = Number(hoursStr)
    const period = hours >= 12 ? 'PM' : 'AM'
    const displayHour = hours % 12 || 12

    return `${displayHour}:${minutes} ${period}`
}