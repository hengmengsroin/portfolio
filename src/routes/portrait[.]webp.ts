import { createFileRoute } from '@tanstack/react-router'
import image from '../assets/portrait.base64?raw'

export const Route = createFileRoute('/portrait.webp')({
  server: {
    handlers: {
      GET: () => new Response(Uint8Array.from(atob(image.trim()), (char) => char.charCodeAt(0)), {
        headers: {
          'Content-Type': 'image/webp',
          'Cache-Control': 'public, max-age=86400',
        },
      }),
    },
  },
})
