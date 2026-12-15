import Field from './Field.jsx'

export default function ShootDetailsForm({ values, onChange }) {
    const bind = (field) => ({ value: values[field], onChange: (e) => onChange(field, e.target.value) })
    return (
        <section className="card" aria-labelledby="shoot-heading">
            <h2 id="shoot-heading" className="title mb-4">Shoot details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
                <Field id="shoot-date" label="Shoot date" type="date" {...bind('date')} />
                <Field id="general-call" label="General call time" type="time" {...bind('generalCallTime')} />
                <Field id="location" label="Shoot location" placeholder="Studio, address or landmark" className="sm:col-span-2" {...bind('location')} />
            </div>
        </section>
    )
}