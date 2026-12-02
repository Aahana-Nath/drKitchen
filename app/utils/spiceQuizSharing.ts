import type { SpicePersonality } from '../data/spiceQuiz'

export type SharePlatform = 'whatsapp' | 'linkedin' | 'x' | 'facebook'

export function buildQuizResultUrl(personality: SpicePersonality, url: string): string {
  const resultUrl = new URL(url)
  resultUrl.searchParams.set('spice-personality', personality.id)
  return resultUrl.toString()
}

export function buildQuizShareText(personality: SpicePersonality, url: string): string {
  return `I discovered my DrKitchen Spice Personality: ${personality.name}!\n\n${personality.description}\n\nDiscover yours at DrKitchen!\n${url}`
}

export function buildQuizShareUrl(platform: SharePlatform, text: string, url: string): string {
  switch (platform) {
    case 'whatsapp': return `https://wa.me/?text=${encodeURIComponent(text)}`
    case 'linkedin': return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    case 'x': return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`
    case 'facebook': return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`
  }
}
