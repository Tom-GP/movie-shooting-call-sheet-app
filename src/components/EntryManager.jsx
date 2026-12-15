import { useRef, useState } from 'react'
import { Pencil, Plus, Save, Trash2 } from 'lucide-react'
import Field from './Field.jsx'
import EmptyState from './EmptyState.jsx'
import { createId } from '../utils/id.js'
import { formatTime } from '../utils/timeUtils.js'

export default function EntryManager({ title, fields, items, timeKey, heading, detail, addLabel, saveLabel, empty, onAdd, onUpdate, onDelete, children }) {
    const blank = Object.fromEntries(fields.map((f) => [f.name, '']))
    const [draft, setDraft] = useState(blank)
    const [editingId, setEditingId] = useState(null)
    const [errors, setErrors] = useState({})
    const formRef = useRef(null)

    const reset = () => {
        setDraft(blank)
        setEditingId(null)
        setErrors({})
    }

    const change = (name, value) => {
        setDraft((prev) => ({ ...prev, [name]: value }))
        setErrors((prev) => ({ ...prev, [name]: '' }))
    }

    const submit = (event) => {
        event.preventDefault()
        const entry = Object.fromEntries(fields.map((f) => [f.name, draft[f.name].trim()]))
        const missing = fields.filter((f) => !entry[f.name])
        if (missing.length) {
            setErrors(Object.fromEntries(missing.map((f) => [f.name, `${f.label} is required.`])))
            return
        }
        if (editingId) onUpdate(editingId, entry)
        else onAdd({ id: createId(), ...entry })
        reset()
    }

    const edit = (item) => {
        setDraft(Object.fromEntries(fields.map((f) => [f.name, item[f.name]])))
        setEditingId(item.id)
        setErrors({})
        formRef.current.querySelector('input').focus()
    }

    const remove = (id) => {
        onDelete(id)
        if (id === editingId) reset()
    }

    return (
        <section className="card" aria-label={title}>
            <h2 className="title mb-4">{title}</h2>
            <form ref={formRef} onSubmit={submit} noValidate>
                <div className="grid gap-3 sm:grid-cols-2">
                    {fields.map(({ name, wide, ...field }) => (
                        <Field
                            key={name}
                            id={`${title}-${name}`.toLowerCase()}
                            {...field}
                            className={wide ? 'sm:col-span-2' : ''}
                            value={draft[name]}
                            error={errors[name]}
                            onChange={(e) => change(name, e.target.value)}
                        />
                    ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                    <button type="submit" className="btn w-full sm:w-auto">
                        {editingId ? <Save className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
                        {editingId ? saveLabel : addLabel}
                    </button>
                    {editingId && (
                        <button type="button" onClick={reset} className="w-full rounded-lg border border-slate-300 px-4 py-2 font-semibold sm:w-auto">
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            {items.length === 0 ? (
                <EmptyState {...empty} />
            ) : (
                <ul className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
                    {items.map((item) => (
                        <li key={item.id} className={`flex items-center gap-3 py-2 ${item.id === editingId ? 'bg-accent/5' : ''}`}>
                            <span className="w-20 shrink-0 font-semibold tabular-nums">{formatTime(item[timeKey])}</span>
                            <span className="min-w-0 flex-1 break-words">
                                <strong className="block">{heading(item)}</strong>
                                <span className="text-slate-600">{detail(item)}</span>
                            </span>
                            <button type="button" onClick={() => edit(item)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100" aria-label={`Edit ${heading(item)}`}>
                                <Pencil className="size-4" aria-hidden="true" />
                            </button>
                            <button type="button" onClick={() => remove(item.id)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" aria-label={`Delete ${heading(item)}`}>
                                <Trash2 className="size-4" aria-hidden="true" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            {children}
        </section>
    )
}