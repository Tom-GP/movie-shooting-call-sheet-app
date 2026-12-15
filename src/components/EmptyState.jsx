export default function EmptyState({ icon: Icon, title, message }) {
    return (
        <div className="mt-4 rounded-lg border border-dashed border-slate-300 px-4 py-6 text-center">
            <Icon className="mx-auto mb-2 size-6 text-slate-400" aria-hidden="true" />
            <p className="font-medium text-slate-700">{title}</p>
            <p className="text-sm text-slate-500">{message}</p>
        </div>
    )
}