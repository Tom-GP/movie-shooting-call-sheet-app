import { Film } from 'lucide-react'
import EntryManager from './EntryManager.jsx'
import GeminiSceneAssistant from './GeminiSceneAssistant.jsx'

const fields = [
    { name: 'sceneNumber', label: 'Scene number', placeholder: '12A' },
    { name: 'time', label: 'Scene time', type: 'time' },
    { name: 'description', label: 'Short description', placeholder: 'Office, opening conversation', wide: true },
]

export default function SceneManager({ scenes, ...actions }) {
    return (
        <EntryManager
            title="Scenes"
            fields={fields}
            items={scenes}
            timeKey="time"
            heading={(s) => `Scene ${s.sceneNumber}`}
            detail={(s) => s.description}
            addLabel="Add Scene"
            saveLabel="Save Scene"
            empty={{ icon: Film, title: 'No scenes yet', message: 'Add the first scene of your shoot day.' }}
            {...actions}
        >
            <GeminiSceneAssistant onAdd={actions.onAdd} scenes={scenes} />
        </EntryManager>
    )
}