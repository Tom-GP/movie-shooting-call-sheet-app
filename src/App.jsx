import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import ShootDetailsForm from './components/ShootDetailsForm.jsx'
import SceneManager from './components/SceneManager.jsx'
import CastManager from './components/CastManager.jsx'
import CallSheetPreview from './components/CallSheetPreview.jsx'
import { emptyCallSheet, loadCallSheet, saveCallSheet } from './utils/storage.js'
import { sortCast, sortScenes } from './utils/sortUtils.js'
import { upsertScene } from './utils/sceneUtils.js'

export default function App() {
    const [callSheet, setCallSheet] = useState(loadCallSheet)
    const [resetCount, setResetCount] = useState(0)

    useEffect(() => saveCallSheet(callSheet), [callSheet])

    const updateDetail = (field, value) => setCallSheet((prev) => ({ ...prev, [field]: value }))
    const addItem = (key, item) =>
        setCallSheet((prev) => ({
            ...prev,
            [key]: key === 'scenes' ? upsertScene(prev.scenes, item) : [...prev[key], item],
        }))
    const updateItem = (key, id, changes) =>
        setCallSheet((prev) => ({ ...prev, [key]: prev[key].map((i) => (i.id === id ? { ...i, ...changes } : i)) }))
    const deleteItem = (key, id) => setCallSheet((prev) => ({ ...prev, [key]: prev[key].filter((i) => i.id !== id) }))

    const clearAll = () => {
        if (!window.confirm('Clear the whole call sheet? This cannot be undone.')) return
        setCallSheet(emptyCallSheet())
        setResetCount((n) => n + 1) // remounts the managers so half-typed entries are cleared too
    }

    const scenes = sortScenes(callSheet.scenes)
    const cast = sortCast(callSheet.cast)
    const actions = (key) => ({
        onAdd: (item) => addItem(key, item),
        onUpdate: (id, changes) => updateItem(key, id, changes),
        onDelete: (id) => deleteItem(key, id),
    })

    return (
        <div className="min-h-screen print:min-h-0">
            <Header onClearAll={clearAll} />
            <main className="mx-auto grid max-w-6xl items-start gap-6 px-4 py-6 lg:grid-cols-2 print:block print:max-w-none print:p-0">
                <div className="min-w-0 space-y-6 print:hidden">
                    <ShootDetailsForm values={callSheet} onChange={updateDetail} />
                    <SceneManager key={`scenes-${resetCount}`} scenes={scenes} {...actions('scenes')} />
                    <CastManager key={`cast-${resetCount}`} cast={cast} {...actions('cast')} />
                </div>
                <div className="min-w-0 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto print:static print:max-h-none print:overflow-visible">
                    <CallSheetPreview data={{ ...callSheet, scenes, cast }} />
                </div>
            </main>
        </div>
    )
}