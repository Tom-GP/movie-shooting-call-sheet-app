import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import GeminiSceneAssistant from '../components/GeminiSceneAssistant.jsx'

const good = { scenes: [{ sceneNumber: '1', description: 'Office', time: '08:30' }], warnings: [] }
const reply = (body, ok = true) => vi.fn().mockResolvedValue({ ok, json: async () => body })

async function parse(fetchMock, text = 'Scene 1') {
    vi.stubGlobal('fetch', fetchMock)
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<GeminiSceneAssistant onAdd={onAdd} />)
    if (text) await user.type(screen.getByLabelText('Paste your scene list'), text)
    await user.click(screen.getByRole('button', { name: 'Parse' }))
    return { user, onAdd }
}
const confirmButton = () => screen.findByRole('button', { name: 'Confirm and Add Scenes' })

describe('Gemini assistant', () => {
    it('adds scenes only after confirmation, and only once', async () => {
        const { user, onAdd } = await parse(reply(good))
        const button = await confirmButton()
        expect(onAdd).not.toHaveBeenCalled()
        await user.dblClick(button)
        expect(onAdd).toHaveBeenCalledTimes(1)
    })
    it('cancels without adding', async () => {
        const { user, onAdd } = await parse(reply(good))
        await confirmButton()
        await user.click(screen.getByRole('button', { name: 'Cancel' }))
        expect(onAdd).not.toHaveBeenCalled()
        expect(screen.queryByText('Office')).not.toBeInTheDocument()
    })
    it('rejects empty input without a request', async () => {
        const fetchMock = reply(good)
        await parse(fetchMock, '')
        expect(screen.getByRole('alert')).toHaveTextContent('Paste a scene list')
        expect(fetchMock).not.toHaveBeenCalled()
    })
    it('warns about a missing time and blocks adding it', async () => {
        await parse(reply({ scenes: [{ ...good.scenes[0], time: '' }], warnings: ['Time is missing'] }))
        expect(await screen.findByText('Time is missing')).toBeInTheDocument()
        expect(await confirmButton()).toBeDisabled()
    })
    it('lets the user edit parsed scene fields before confirming', async () => {
        const { user, onAdd } = await parse(reply(good))
        const sceneInput = await screen.findByLabelText('Scene number for item 1')
        const descInput = screen.getByLabelText('Description for item 1')
        const timeInput = screen.getByLabelText('Time for item 1')

        await user.clear(sceneInput)
        await user.type(sceneInput, ' 12A ')
        await user.clear(descInput)
        await user.type(descInput, 'Rooftop chase')
        await user.clear(timeInput)
        await user.type(timeInput, '19:45')

        await user.click(await confirmButton())
        expect(onAdd).toHaveBeenCalledWith(
            expect.objectContaining({ sceneNumber: '12A', description: 'Rooftop chase', time: '19:45' }),
        )
    })
    it.each([
        ['invalid response', reply({ nope: true }), 'invalid response'],
        ['quota error', reply({ error: 'Free quota exhausted' }, false), 'quota exhausted'],
        ['network error', vi.fn().mockRejectedValue(new TypeError()), 'Network error'],
    ])('shows a message for a %s', async (_name, fetchMock, message) => {
        await parse(fetchMock)
        expect(await screen.findByRole('alert')).toHaveTextContent(message)
    })
})