import { Clapperboard, Printer, Trash2 } from 'lucide-react'

export default function Header({ onClearAll }) {
    return (
        <header className="print:hidden border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
                <div className="flex items-center gap-3">
                    <Clapperboard className="size-8 text-accent" aria-hidden="true" />
                    <div>
                        <h1 className="font-display text-3xl font-bold leading-none">CallSheet</h1>
                        <p className="text-sm text-slate-500">Plan your shoot day.</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button type="button" onClick={onClearAll} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 font-semibold text-slate-700 hover:bg-slate-100">
                        <Trash2 className="size-4" aria-hidden="true" /> <span className="sr-only sm:not-sr-only">Clear All</span>
                    </button>
                    <button type="button" className="btn" onClick={() => window.print()}>
                        <Printer className="size-4" aria-hidden="true" /> <span>Print<span className="sr-only sm:not-sr-only"> Call Sheet</span></span>
                    </button>
                </div>
            </div>
        </header>
    )
}