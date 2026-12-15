import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Runs the Vercel function during `npm run dev`.
const localApi = () => ({
    name: 'local-api',
    configureServer(server) {
        server.middlewares.use('/api/parse-scenes', async (req, res) => {
            let raw = ''
            for await (const chunk of req) {
                raw += chunk
                if (raw.length > 50000) break
            }
            try {
                req.body = JSON.parse(raw)
            } catch {
                req.body = {}
            }
            res.status = (code) => ((res.statusCode = code), res)
            res.json = (data) => {
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify(data))
            }
            const { default: handler } = await server.ssrLoadModule('/api/parse-scenes.js')
            await handler(req, res)
        })
    },
})

export default defineConfig(({ mode }) => {
    Object.assign(process.env, loadEnv(mode, process.cwd(), 'GEMINI_'))
    return {
        plugins: [react(), tailwindcss(), localApi()],
        test: { environment: 'jsdom', setupFiles: './src/test/setup.js' },
    }
})