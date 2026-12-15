export default function Field({ label, id, error, className = '', ...props }) {
    return (
        <div className={className}>
            <label htmlFor={id} className="label">{label}</label>
            <input id={id} name={id} className={`input ${error ? 'border-red-500' : ''}`} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
            {error && <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    )
}