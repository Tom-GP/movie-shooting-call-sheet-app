import { Users } from 'lucide-react'
import EntryManager from './EntryManager.jsx'

const fields = [
    { name: 'name', label: 'Actor name', placeholder: 'Full name' },
    { name: 'character', label: 'Character name', placeholder: 'Role' },
    { name: 'callTime', label: 'Individual call time', type: 'time' },
]

export default function CastManager({ cast, ...actions }) {
    return (
        <EntryManager
            title="Cast"
            fields={fields}
            items={cast}
            timeKey="callTime"
            heading={(c) => c.name}
            detail={(c) => c.character}
            addLabel="Add Cast Member"
            saveLabel="Save Cast Member"
            empty={{ icon: Users, title: 'No cast yet', message: 'Add each performer and when they should arrive.' }}
            {...actions}
        />
    )
}