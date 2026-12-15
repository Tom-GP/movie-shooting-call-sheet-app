import { formatDate } from '../utils/dateUtils.js'
import { formatTime } from '../utils/timeUtils.js'

const show = (time) => (time ? formatTime(time) : '--:--')

function Schedule({ title, empty, rows }) {
    return (
        <div className="mt-6">
            <h3 className="border-b-2 border-slate-900 pb-1 font-display text-lg font-bold">{title}</h3>
            {rows.length === 0 ? (
                <p className="py-3 text-sm text-slate-500">{empty}</p>
            ) : (
                <ul className="divide-y divide-slate-200">
                    {rows.map((row) => (
                        <li key={row.id} className="flex gap-4 py-2">
                            <span className="w-20 shrink-0 font-semibold tabular-nums">{show(row.time)}</span>
                            <span className="min-w-0 break-words">
                                <strong className="block">{row.heading}</strong>
                                <span className="text-slate-600">{row.detail}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default function CallSheetPreview({ data }) {
    const { date, location, generalCallTime, scenes, cast } = data
    return (
        <article className="card border-t-8 border-t-accent print:rounded-none print:border-x-0 print:border-b-0 print:p-0 print:pt-3" aria-label="Call sheet preview">
            <h2 className="font-display text-3xl font-bold">Call sheet</h2>
            <p className="text-sm text-slate-600">CallSheet · Daily production schedule</p>
            <div className="my-4 rounded-lg bg-accent/5 p-4 print-block print:border print:border-slate-400 print:bg-transparent">
                <p className="text-sm font-medium text-slate-600">General call time</p>
                <p className="font-display text-5xl font-bold tabular-nums text-accent">{show(generalCallTime)}</p>
            </div>
            <dl className="grid gap-3 sm:grid-cols-2">
                <div><dt className="text-sm text-slate-500">Shoot date</dt><dd className="font-semibold">{formatDate(date)}</dd></div>
                <div><dt className="text-sm text-slate-500">Location</dt><dd className="break-words font-semibold">{location || 'Not set'}</dd></div>
            </dl>
            <Schedule
                title="Scene schedule"
                empty="Scenes will appear here."
                rows={scenes.map((s) => ({ id: s.id, time: s.time, heading: `Scene ${s.sceneNumber}`, detail: s.description }))}
            />
            <Schedule
                title="Cast calls"
                empty="Cast members will appear here."
                rows={cast.map((c) => ({ id: c.id, time: c.callTime, heading: c.name, detail: c.character }))}
            />
        </article>
    )
}