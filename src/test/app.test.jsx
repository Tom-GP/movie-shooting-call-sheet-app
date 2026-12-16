import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'
import { STORAGE_KEY } from '../utils/storage.js'

const setup = () => ({ user: userEvent.setup(), ...render(<App />) })
const preview = () => within(screen.getByRole('article', { name: 'Call sheet preview' }))
const fill = async (user, values) => {
    for (const [label, value] of Object.entries(values)) await user.type(screen.getByLabelText(label), value)
}

describe('call sheet', () => {
    it('shows shoot details in the preview', async () => {
        const { user } = setup()
        await fill(user, { 'Shoot date': '2026-12-20', 'Shoot location': 'Kochi' })
        expect(preview().getByText('Kochi')).toBeInTheDocument()
        expect(preview().getByText(/20 December 2026/)).toBeInTheDocument()
    })
    it('adds and deletes a scene', async () => {
        const { user } = setup()
        await fill(user, { 'Scene number': '7', 'Scene time': '08:30', 'Short description': 'Office' })
        await user.click(screen.getByRole('button', { name: 'Add Scene' }))
        expect(preview().getByText('Scene 7')).toBeInTheDocument()
        await user.click(screen.getByRole('button', { name: 'Delete Scene 7' }))
        expect(preview().queryByText('Scene 7')).not.toBeInTheDocument()
    })
    it('adds and deletes a cast member', async () => {
        const { user } = setup()
        await fill(user, { 'Actor name': 'Asha', 'Character name': 'Lead', 'Individual call time': '07:00' })
        await user.click(screen.getByRole('button', { name: 'Add Cast Member' }))
        expect(preview().getByText('Asha')).toBeInTheDocument()
        await user.click(screen.getByRole('button', { name: 'Delete Asha' }))
        expect(preview().queryByText('Asha')).not.toBeInTheDocument()
    })
    it('requires every scene field', async () => {
        const { user } = setup()
        await user.click(screen.getByRole('button', { name: 'Add Scene' }))
        expect(screen.getAllByRole('alert')).toHaveLength(3)
    })
    it('updates an existing scene when adding the same scene number', async () => {
        const { user } = setup()
        await fill(user, { 'Scene number': '4', 'Scene time': '11:19', 'Short description': 'dsjhd k' })
        await user.click(screen.getByRole('button', { name: 'Add Scene' }))

        await fill(user, { 'Scene number': ' 4 ', 'Scene time': '13:56', 'Short description': 'airport' })
        await user.click(screen.getByRole('button', { name: 'Add Scene' }))

        expect(preview().getAllByText('Scene 4')).toHaveLength(1)
        expect(preview().queryByText('dsjhd k')).not.toBeInTheDocument()
        expect(preview().getByText('airport')).toBeInTheDocument()
    })
    it('restores saved data', () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ location: 'Munnar' }))
        setup()
        expect(screen.getByLabelText('Shoot location')).toHaveValue('Munnar')
    })
})