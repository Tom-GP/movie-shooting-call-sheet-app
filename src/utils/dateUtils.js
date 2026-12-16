export function formatDate(date) {
    if (!date) return 'Not set'
    // Adding a time makes the date local, so it never shifts by a day.
    return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}