import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// games.json keeps everything BGG returned, but no page shows these fields and
// they're most of its size. Remove a field from this list to use it in the app.
const UNUSED_GAME_FIELDS = ['description', 'image']

const trimGamesJson = {
  name: 'trim-games-json',
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('/src/data/games.json')) return null
    return JSON.stringify(JSON.parse(code), (key, value) =>
      UNUSED_GAME_FIELDS.includes(key) ? undefined : value,
    )
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [trimGamesJson, react(), tailwindcss()],
})
