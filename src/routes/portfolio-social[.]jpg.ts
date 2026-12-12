import { createFileRoute } from '@tanstack/react-router'
import image from '../assets/portfolio-social.base64?raw'

export const Route = createFileRoute('/portfolio-social.jpg')({
  server: {
    handlers: {
      GET: () => new Response(Uint8Array.from(atob(image.trim()), (char) => char.charCodeAt(0)), {
        headers: {
          'Content-Type': 'image/jpeg',
          'Cache-Control': 'public, max-age=86400',
        },
      }),
    },
  },
})
