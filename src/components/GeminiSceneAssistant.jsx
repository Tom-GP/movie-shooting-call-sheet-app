import { useEffect, useRef, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { parseScenes } from '../utils/parseScenes.js'
import { createId } from '../utils/id.js'
import { findDuplicateScenes } from '../utils/aiUtils.js'

const complete = (s) => s.sceneNumber.trim() && s.description.trim() && s.time
const secondary = 'rounded-lg border border-slate-300 px-4 py-2 font-semibold'

export default function GeminiSceneAssistant({ onAdd, scenes = [] }) {
    const [text, setText] = useState('')
    const [result, setResult] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const request = useRef(null)
    const added = useRef(false)

    useEffect(() => () => request.current?.abort(), [])

    const cancel = () => {
        request.current?.abort()
        request.current = null
        setResult(null)
        setError('')
        setLoading(false)
    }

    const parse = async () => {
        if (!text.trim()) return setError('Paste a scene list first.')
        cancel()
        const controller = new AbortController()
        request.current = controller
        setLoading(true)
        try {
            const data = await parseScenes(text, controller.signal)
            if (controller.signal.aborted) return
            added.current = false
            setResult(data)
        } catch (e) {
            if (!controller.signal.aborted) setError(e.message)
        }
        if (!controller.signal.aborted) setLoading(false)
    }

    const updateScene = (index, field, value) =>
        setResult((prev) => ({
            ...prev,
            scenes: prev.scenes.map((s, i) => (i === index ? { ...s, [field]: value } : s)),
        }))

    const confirm = () => {
        if (added.current) return
        added.current = true
        result.scenes
            .filter(complete)
            .forEach((scene) =>
                onAdd({
                    id: createId(),
                    ...scene,
                    sceneNumber: scene.sceneNumber.trim(),
                    description: scene.description.trim(),
                }),
            )
        setResult(null)
        setText('')
    }

    const ready = result?.scenes.filter(complete).length ?? 0
    const duplicates = result ? findDuplicateScenes(result.scenes, scenes) : []

    return (
        <div className="mt-6 border-t border-slate-200 pt-4">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold">
                <Sparkles className="size-5 text-accent" aria-hidden="true" /> AI Assistant
            </h3>
            <label htmlFor="ai-text" className="label mt-2">Paste your scene list</label>
            <textarea id="ai-text" rows="4" maxLength={5000} className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Scene 1 - Opening scene at the office - 08:30" />
            <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className="btn disabled:opacity-50" onClick={parse} disabled={loading}>
                    {loading ? 'Parsing…' : 'Parse'}
                </button>
                {(loading || result) && <button type="button" className={secondary} onClick={cancel}>Cancel</button>}
            </div>
            {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
            {result && (
                <div className="mt-4">
                    {result.warnings.length > 0 && (
                        <ul aria-label="Warnings" className="mb-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
                            {result.warnings.map((w, i) => <li key={i}>{w}</li>)}
                        </ul>
                    )}
                    {duplicates.length > 0 && (
                        <p className="mb-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
                            Already in your call sheet: scene {duplicates.join(', ')}
                        </p>
                    )}
                    {result.scenes.length === 0 && <p className="text-sm">No scenes were found.</p>}
                    <ul className="divide-y divide-slate-200">
                        {result.scenes.map((s, i) => (
                            <li key={i} className="grid gap-2 py-3 sm:grid-cols-[6rem_1fr_9rem] sm:items-center">
                                <input
                                    type="text"
                                    aria-label={`Scene number for item ${i + 1}`}
                                    placeholder="Scene #"
                                    className="input"
                                    value={s.sceneNumber}
                                    onChange={(e) => updateScene(i, 'sceneNumber', e.target.value)}
                                />
                                <input
                                    type="text"
                                    aria-label={`Description for item ${i + 1}`}
                                    placeholder="Description"
                                    className="input"
                                    value={s.description}
                                    onChange={(e) => updateScene(i, 'description', e.target.value)}
                                />
                                <input
                                    type="time"
                                    aria-label={`Time for item ${i + 1}`}
                                    className="input"
                                    value={s.time}
                                    onChange={(e) => updateScene(i, 'time', e.target.value)}
                                />
                            </li>
                        ))}
                    </ul>
                    {ready < result.scenes.length && <p className="text-sm text-slate-600">Incomplete items will not be added.</p>}
                    <button type="button" className="btn mt-2 disabled:opacity-50" onClick={confirm} disabled={!ready}>
                        Confirm and Add Scenes
                    </button>
                </div>
            )}
        </div>
    )
}